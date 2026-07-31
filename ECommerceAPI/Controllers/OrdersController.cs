using System.Security.Claims;
using AutoMapper;
using ECommerceAPI.Dtos;
using ECommerceAPI.Models;
using ECommerceAPI.Repositories;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ECommerceAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class OrdersController : ControllerBase
    {
        private readonly IOrderRepository _orderRepo;
        private readonly IProductRepository _productRepo;
        private readonly IMapper _mapper;

        public OrdersController(IOrderRepository orderRepo, IProductRepository productRepo, IMapper mapper)
        {
            _orderRepo = orderRepo;
            _productRepo = productRepo;
            _mapper = mapper;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<OrderDto>>> GetOrders()
        {
            var role = User.FindFirstValue(ClaimTypes.Role);
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            if (role == "Admin")
            {
                var orders = await _orderRepo.GetOrders();
                return Ok(_mapper.Map<IEnumerable<OrderDto>>(orders));
            }
            else
            {
                var orders = await _orderRepo.GetUserOrders(userId);
                return Ok(_mapper.Map<IEnumerable<OrderDto>>(orders));
            }
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<OrderDto>> GetOrder(int id)
        {
            var order = await _orderRepo.GetOrderById(id);
            if (order == null) return NotFound();

            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
            var role = User.FindFirstValue(ClaimTypes.Role);

            if (order.UserId != userId && role != "Admin")
            {
                return Unauthorized();
            }

            return Ok(_mapper.Map<OrderDto>(order));
        }

        [HttpPost]
        public async Task<ActionResult<OrderDto>> CreateOrder(OrderCreateDto orderDto)
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
            var order = new Order
            {
                UserId = userId,
                OrderDate = DateTime.UtcNow,
                Status = "Pending",
                OrderItems = new List<OrderItem>()
            };

            decimal total = 0;

            foreach (var item in orderDto.OrderItems)
            {
                var product = await _productRepo.GetProductById(item.ProductId);
                if (product == null) return BadRequest($"Product {item.ProductId} not found.");

                var orderItem = new OrderItem
                {
                    ProductId = item.ProductId,
                    Quantity = item.Quantity,
                    Price = product.Price
                };

                order.OrderItems.Add(orderItem);
                total += product.Price * item.Quantity;
            }

            order.TotalPrice = total;
            var createdOrder = await _orderRepo.CreateOrder(order);

            return CreatedAtAction(nameof(GetOrder), new { id = createdOrder.Id }, _mapper.Map<OrderDto>(createdOrder));
        }

        [HttpPatch("{id}/status")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<OrderDto>> UpdateStatus(int id, [FromBody] string status)
        {
            var updatedOrder = await _orderRepo.UpdateOrderStatus(id, status);
            if (updatedOrder == null) return NotFound();
            return Ok(_mapper.Map<OrderDto>(updatedOrder));
        }

        [HttpGet("dashboard")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult> GetDashboard()
        {
            var totalUsers = await _orderRepo.GetTotalUsers();
            var totalOrders = await _orderRepo.GetTotalOrders();
            var totalRevenue = await _orderRepo.GetTotalRevenue();

            return Ok(new
            {
                TotalUsers = totalUsers,
                TotalOrders = totalOrders,
                TotalRevenue = totalRevenue
            });
        }
    }
}

using ECommerceAPI.Models;

namespace ECommerceAPI.Repositories
{
    public interface IOrderRepository
    {
        Task<IEnumerable<Order>> GetOrders();
        Task<IEnumerable<Order>> GetUserOrders(int userId);
        Task<Order?> GetOrderById(int id);
        Task<Order> CreateOrder(Order order);
        Task<Order?> UpdateOrderStatus(int id, string status);
        Task<bool> DeleteOrder(int id);
        
        // Dashboard stats
        Task<int> GetTotalUsers();
        Task<int> GetTotalOrders();
        Task<decimal> GetTotalRevenue();
    }
}

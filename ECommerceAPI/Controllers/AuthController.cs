using ECommerceAPI.Dtos;
using ECommerceAPI.Models;
using ECommerceAPI.Repositories;
using Microsoft.AspNetCore.Mvc;

namespace ECommerceAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IAuthRepository _authRepo;

        public AuthController(IAuthRepository authRepo)
        {
            _authRepo = authRepo;
        }

        [HttpPost("register")]
        public async Task<ActionResult<UserResponseDto>> Register(UserRegisterDto request)
        {
            var user = new User
            {
                Name = request.Name,
                Email = request.Email,
                Role = "User" // Default role
            };

            var registeredUser = await _authRepo.Register(user, request.Password);

            if (registeredUser == null)
            {
                return BadRequest("User already exists.");
            }

            var token = await _authRepo.Login(request.Email, request.Password);

            return Ok(new UserResponseDto
            {
                Id = registeredUser.Id,
                Name = registeredUser.Name,
                Email = registeredUser.Email,
                Role = registeredUser.Role,
                Token = token!
            });
        }

        [HttpPost("login")]
        public async Task<ActionResult<UserResponseDto>> Login(UserLoginDto request)
        {
            var token = await _authRepo.Login(request.Email, request.Password);

            if (token == null)
            {
                return BadRequest("Invalid credentials.");
            }

            // In a real app, you might want to fetch the user details too
            // For now, we'll return the token and some dummy info or fetch user
            return Ok(new { Token = token });
        }
    }
}

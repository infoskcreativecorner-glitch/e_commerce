using ECommerceAPI.Models;

namespace ECommerceAPI.Repositories
{
    public interface IAuthRepository
    {
        Task<User?> Register(User user, string password);
        Task<string?> Login(string email, string password);
        Task<bool> UserExists(string email);
    }
}

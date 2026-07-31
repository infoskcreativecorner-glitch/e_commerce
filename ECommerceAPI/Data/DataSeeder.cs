using ECommerceAPI.Data;
using ECommerceAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace ECommerceAPI.Data
{
    public static class DataSeeder
    {
        public static async Task SeedData(DataContext context)
        {
            if (await context.Products.AnyAsync()) return;

            var products = new List<Product>
            {
                new Product
                {
                    Title = "iPhone 15 Pro",
                    Description = "The latest iPhone with Titanium design, A17 Pro chip, and advanced camera system.",
                    Price = 999.99m,
                    Category = "Electronics",
                    Stock = 50,
                    ImageUrl = "https://m.media-amazon.com/images/I/81Sig6biNGL._AC_SL1500_.jpg"
                },
                new Product
                {
                    Title = "MacBook Air M2",
                    Description = "Supercharged by M2, the redesigned MacBook Air is more portable than ever.",
                    Price = 1199.00m,
                    Category = "Electronics",
                    Stock = 30,
                    ImageUrl = "https://m.media-amazon.com/images/I/71f5Eu5lJSL._AC_SL1500_.jpg"
                },
                new Product
                {
                    Title = "Sony WH-1000XM5",
                    Description = "Industry leading noise canceling wireless headphones with crystal clear calls.",
                    Price = 348.00m,
                    Category = "Electronics",
                    Stock = 100,
                    ImageUrl = "https://m.media-amazon.com/images/I/51aXvjzcKLL._AC_SL1200_.jpg"
                },
                new Product
                {
                    Title = "Samsung Galaxy S24 Ultra",
                    Description = "Epic camera, AI features, and integrated S Pen. The ultimate smartphone experience.",
                    Price = 1299.99m,
                    Category = "Electronics",
                    Stock = 45,
                    ImageUrl = "https://m.media-amazon.com/images/I/71RZAucS-kL._AC_SL1500_.jpg"
                },
                new Product
                {
                    Title = "AirPods Pro (2nd Gen)",
                    Description = "Active Noise Cancellation, Transparency mode, and adaptive audio for immersive sound.",
                    Price = 249.00m,
                    Category = "Electronics",
                    Stock = 150,
                    ImageUrl = "https://m.media-amazon.com/images/I/61SUj2W5yXL._AC_SL1500_.jpg"
                },
                new Product
                {
                    Title = "Dell XPS 13 Laptop",
                    Description = "Stunning 13.4-inch display, powerful Intel processor, and premium build quality.",
                    Price = 1099.00m,
                    Category = "Electronics",
                    Stock = 25,
                    ImageUrl = "https://m.media-amazon.com/images/I/71m6k4L2vML._AC_SL1500_.jpg"
                },
                new Product
                {
                    Title = "Nintendo Switch OLED",
                    Description = "Vibrant 7-inch OLED screen, wide adjustable stand, and wired LAN port.",
                    Price = 349.99m,
                    Category = "Electronics",
                    Stock = 80,
                    ImageUrl = "https://m.media-amazon.com/images/I/61ZlxR4XeyL._AC_SL1500_.jpg"
                },
                new Product
                {
                    Title = "Logitech MX Master 3S",
                    Description = "Ultimate wireless productivity mouse with silent clicks and 8K DPI tracking.",
                    Price = 99.00m,
                    Category = "Electronics",
                    Stock = 200,
                    ImageUrl = "https://m.media-amazon.com/images/I/61ni3t1ryQL._AC_SL1500_.jpg"
                }
            };

            await context.Products.AddRangeAsync(products);
            await context.SaveChangesAsync();
        }
    }
}

using Microsoft.EntityFrameworkCore;

namespace backend.Models
{
    public class BooksContext : DbContext
    {
        public BooksContext(DbContextOptions<BooksContext> options)
            : base(options)
        {
        }
        public DbSet<Books> Books { get; set; }
        public DbSet<User> Users { get; set; }
    }
}

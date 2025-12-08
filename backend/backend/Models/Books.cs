namespace backend.Models
{
    public class Books
    {
        public int ID { get; set; }

        public string Title { get; set; } 

        public string Author { get; set; } 

        public string Description { get; set; } 

        public bool IsAvailable { get; set; }

    }
}

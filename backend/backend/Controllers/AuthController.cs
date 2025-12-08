using backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;

namespace backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly BooksContext _context;
        private readonly IConfiguration _config;
        private readonly byte[] _hmacKey;

        public AuthController(BooksContext context, IConfiguration config)
        {
            _context = context;
            _config = config;
            _hmacKey = Encoding.UTF8.GetBytes("DushanRathnakumara15939KegaluVidyalaya");
        }

        //signup
        [HttpPost("signup")]
        public IActionResult Signup(User request)
        {
            if (_context.Users.Any(u => u.Username == request.Username))
                return BadRequest("Username already exists");

            if (_context.Users.Any(u => u.Email == request.Email))
                return BadRequest("Email already exists");

            using var hmac = new HMACSHA256(_hmacKey);
            string hashed = Convert.ToBase64String(
                hmac.ComputeHash(Encoding.UTF8.GetBytes(request.PasswordHash)));

            var user = new User
            {
                Username = request.Username,
                Email = request.Email,
                PasswordHash = hashed
            };

            _context.Users.Add(user);
            _context.SaveChanges();

            return Ok("User Registered Successfully!");
        }

        //login
        [HttpPost("signin")]
        public IActionResult Signin([FromBody] LoginRequest request)
        {
            var user = _context.Users.FirstOrDefault(x => x.Username == request.Username);
            if (user == null) return BadRequest("User not found");

            using var hmac = new HMACSHA256(_hmacKey);
            string hashed = Convert.ToBase64String(
                hmac.ComputeHash(Encoding.UTF8.GetBytes(request.Password)));

            if (hashed != user.PasswordHash)
                return BadRequest("Incorrect password!");

            string token = CreateToken(user);

            return Ok(new { Token = token, Username = user.Username });
        }

        private string CreateToken(User user)
        {
            var claims = new[]
            {
                new Claim(ClaimTypes.Name, user.Username),
                new Claim(ClaimTypes.Email, user.Email)
            };

            var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(_config["Jwt:Key"]));

            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: _config["Jwt:Issuer"],
                audience: _config["Jwt:Audience"],
                claims: claims,
                expires: DateTime.Now.AddHours(2),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }

    public class LoginRequest
    {
        public string Username { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
    }
}

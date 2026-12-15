
//using BCrypt.Net;
//using Maddad.DTOs.Auth;
//using Maddad.Models;
//using Microsoft.AspNetCore.RateLimiting;
//using Microsoft.AspNetCore.Authorization;
//using Microsoft.AspNetCore.Identity.Data;
//using Microsoft.AspNetCore.Mvc;
//using Microsoft.EntityFrameworkCore;
//using Microsoft.IdentityModel.Tokens;
//using System.Collections.Generic;
//using System.IdentityModel.Tokens.Jwt;
//using System.Security.Claims;
//using System.Security.Cryptography;
//using System.Text;

//namespace Maddad.Controllers
//{
//    [Route("api/Auth")]
//    [ApiController]
//    public class AuthController : Controller
//    {
//        private readonly MaddadContext _context;
//        private readonly IConfiguration _config;

//        private static readonly TimeSpan AccessTokenLifetime = TimeSpan.FromMinutes(30);

//        private static readonly TimeSpan RefreshTokenLifetime = TimeSpan.FromDays(7);

//        private const string JwtIssuer = "Maddad.AuthService";
//        private const string JwtAudience = "Maddad.Clients";

//        public AuthController(MaddadContext context)
//        {
//            _context = context;
//        }

//        [HttpPost("login")]
//        [EnableRateLimiting("AuthLimiter")]
//        public async Task<IActionResult> Login([FromBody] LoginDto request)
//        {
//            var foundUser = await _context.Users
//                .Include(u => u.Role) // ضروري جداً
//                .FirstOrDefaultAsync(user => user.UserName == request.UserName);
//            if (foundUser == null)
//                return Unauthorized("User not found");

//            if (string.IsNullOrWhiteSpace(foundUser.PasswordHash))
//                return StatusCode(500, "Password hash is missing");

//            bool isValidPassword = BCrypt.Net.BCrypt.Verify(
//                request.Password,
//                foundUser.PasswordHash
//            );

//            if (!isValidPassword)
//                return Unauthorized("Invalid credentials");

//            var user = await _context.Users.SingleOrDefaultAsync(u => u.UserName == request.UserName);
//            if (user == null  )
//                return Unauthorized(new { message = "Invalid username or password." });

//            if (!user.IsActive)
//                return Unauthorized(new { message = "Account is deactivated. Contact an administrator." });
//            var accessToken = GenerateAccessToken(foundUser);
//            var refreshToken = GenerateRefreshToken();

//            foundUser.RefreshTokenHash = BCrypt.Net.BCrypt.HashPassword(refreshToken);
//            foundUser.RefreshTokenExpiresAt = DateTime.UtcNow.Add(RefreshTokenLifetime);
//            foundUser.RefreshTokenRevokedAt = null;

//            await _context.SaveChangesAsync();

//            return Ok(new
//            {
//                AccessToken = accessToken,
//                RefreshToken = refreshToken
//            });
//        }

//        [HttpPost("refresh")]
//        [EnableRateLimiting("AuthLimiter")]
//        public async Task<IActionResult> Refresh([FromBody] RefreshRequests request)
//        {
//            var user = await _context.Users
//     .Include(u => u.Role) 
//     .FirstOrDefaultAsync(s => s.UserName == request.UserName);

//            if (user == null)
//                return Unauthorized("Invalid refresh request");

//            if (user.RefreshTokenRevokedAt != null)
//                return Unauthorized("Refresh token is revoked");

//            if (user.RefreshTokenExpiresAt == null || user.RefreshTokenExpiresAt <= DateTime.UtcNow)
//                return Unauthorized("Refresh token expired");

//            if (string.IsNullOrWhiteSpace(user.RefreshTokenHash))
//                return Unauthorized("Invalid refresh token");

//            bool refreshValid = BCrypt.Net.BCrypt.Verify(request.RefreshToken, user.RefreshTokenHash);
//            if (!refreshValid)
//                return Unauthorized("Invalid refresh token");



//            // إصدار Access Token جديد
//            var newAccessToken = GenerateAccessToken(user);

//            // Rotation: استبدال الـ Refresh Token بآخر جديد
//            var newRefreshToken = GenerateRefreshToken();
//            user.RefreshTokenHash = BCrypt.Net.BCrypt.HashPassword(newRefreshToken);
//            user.RefreshTokenExpiresAt = DateTime.UtcNow.Add(RefreshTokenLifetime);
//            user.RefreshTokenRevokedAt = null;

//            // أهم سطر: حفظ التغييرات بقاعدة البيانات
//            await _context.SaveChangesAsync();

//            return Ok(new TokenResponse
//            {
//                AccessToken = newAccessToken,
//                RefreshToken = newRefreshToken
//            });
//        }

//        [HttpPost("logout")]
//        public async Task<IActionResult> Logout([FromBody] LogoutRequest request)
//        {
//            var user = await _context.Users
//                .FirstOrDefaultAsync(s => s.UserName == request.userName);

//            if (user == null)
//                return Ok(); // لا نكشف إذا كان المستخدم موجوداً

//            if (string.IsNullOrWhiteSpace(user.RefreshTokenHash))
//                return Ok();

//            bool refreshValid = BCrypt.Net.BCrypt.Verify(request.RefreshToken, user.RefreshTokenHash);
//            if (!refreshValid)
//                return Ok();

//            user.RefreshTokenRevokedAt = DateTime.UtcNow;

//            // حفظ الإلغاء بقاعدة البيانات
//            await _context.SaveChangesAsync();

//            return Ok("Logged out successfully");
//        }

//        // دالة واحدة لتوليد الـ Access Token (تُستعمل في Login و Refresh)
//        private static string GenerateAccessToken(User user)
//        {
//            var claims = new[]
//            {
//                new Claim(ClaimTypes.NameIdentifier, user.UserId.ToString()),
//                new Claim(ClaimTypes.Email, user.UserName),
//               // 1. هذا للـ ASP.NET Core (يقبل الاسم "Admin" في [Authorize])
//               new Claim(ClaimTypes.Role, user.Role.RoleName),

//               // 2. هذا للفرونت إند (ليقرأ منه الـ RoleId كما كان يفعل سابقاً)
//                 new Claim("RoleId", user.RoleId.ToString()),
//                new Claim(ClaimTypes.Name,user.FullName.ToString())
//            };

//            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(JwtKey));
//            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

//            var token = new JwtSecurityToken(
//                issuer: JwtIssuer,
//                audience: JwtAudience,
//                claims: claims,
//                expires: DateTime.UtcNow.Add(AccessTokenLifetime),
//                signingCredentials: creds
//            );

//            return new JwtSecurityTokenHandler().WriteToken(token);
//        }

//        private static string GenerateRefreshToken()
//        {
//            var bytes = new byte[64];
//            using var rng = RandomNumberGenerator.Create();
//            rng.GetBytes(bytes);
//            return Convert.ToBase64String(bytes);
//        }
//    }
//}using BCrypt.Net;
using Maddad.DTOs.Auth;
using Maddad.Models;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Collections.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;

namespace Maddad.Controllers
{
    [Route("api/Auth")]
    [ApiController]
    public class AuthController : Controller
    {
        private readonly MaddadContext _context;
        private readonly IConfiguration _config;

        private static readonly TimeSpan AccessTokenLifetime = TimeSpan.FromMinutes(30);

        private static readonly TimeSpan RefreshTokenLifetime = TimeSpan.FromDays(7);

        private const string JwtIssuer = "Maddad.AuthService";
        private const string JwtAudience = "Maddad.Clients";

        public AuthController(MaddadContext context, IConfiguration config)
        {
            _context = context;
            _config = config;
        }

        [HttpPost("login")]
        [EnableRateLimiting("AuthLimiter")]
        public async Task<IActionResult> Login([FromBody] LoginDto request)
        {
            var foundUser = await _context.Users
                .Include(u => u.Role) // ضروري جداً
                .FirstOrDefaultAsync(user => user.UserName == request.UserName);
            if (foundUser == null)
                return Unauthorized("User not found");

            if (string.IsNullOrWhiteSpace(foundUser.PasswordHash))
                return StatusCode(500, "Password hash is missing");

            bool isValidPassword = BCrypt.Net.BCrypt.Verify(
                request.Password,
                foundUser.PasswordHash
            );

            if (!isValidPassword)
                return Unauthorized("Invalid credentials");

            var user = await _context.Users.SingleOrDefaultAsync(u => u.UserName == request.UserName);
            if (user == null)
                return Unauthorized(new { message = "Invalid username or password." });

            if (!user.IsActive)
                return Unauthorized(new { message = "Account is deactivated. Contact an administrator." });
            var accessToken = GenerateAccessToken(foundUser);
            var refreshToken = GenerateRefreshToken();

            foundUser.RefreshTokenHash = BCrypt.Net.BCrypt.HashPassword(refreshToken);
            foundUser.RefreshTokenExpiresAt = DateTime.UtcNow.Add(RefreshTokenLifetime);
            foundUser.RefreshTokenRevokedAt = null;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                AccessToken = accessToken,
                RefreshToken = refreshToken
            });
        }

        [HttpPost("refresh")]
        [EnableRateLimiting("AuthLimiter")]
        public async Task<IActionResult> Refresh([FromBody] RefreshRequests request)
        {
            var user = await _context.Users
                .Include(u => u.Role)
                .FirstOrDefaultAsync(s => s.UserName == request.UserName);

            if (user == null)
                return Unauthorized("Invalid refresh request");

            if (user.RefreshTokenRevokedAt != null)
                return Unauthorized("Refresh token is revoked");

            if (user.RefreshTokenExpiresAt == null || user.RefreshTokenExpiresAt <= DateTime.UtcNow)
                return Unauthorized("Refresh token expired");

            if (string.IsNullOrWhiteSpace(user.RefreshTokenHash))
                return Unauthorized("Invalid refresh token");

            bool refreshValid = BCrypt.Net.BCrypt.Verify(request.RefreshToken, user.RefreshTokenHash);
            if (!refreshValid)
                return Unauthorized("Invalid refresh token");

            // إصدار Access Token جديد
            var newAccessToken = GenerateAccessToken(user);

            // Rotation: استبدال الـ Refresh Token بآخر جديد
            var newRefreshToken = GenerateRefreshToken();
            user.RefreshTokenHash = BCrypt.Net.BCrypt.HashPassword(newRefreshToken);
            user.RefreshTokenExpiresAt = DateTime.UtcNow.Add(RefreshTokenLifetime);
            user.RefreshTokenRevokedAt = null;

            // أهم سطر: حفظ التغييرات بقاعدة البيانات
            await _context.SaveChangesAsync();

            return Ok(new TokenResponse
            {
                AccessToken = newAccessToken,
                RefreshToken = newRefreshToken
            });
        }

        [HttpPost("logout")]
        public async Task<IActionResult> Logout([FromBody] LogoutRequest request)
        {
            var user = await _context.Users
                .FirstOrDefaultAsync(s => s.UserName == request.userName);

            if (user == null)
                return Ok(); // لا نكشف إذا كان المستخدم موجوداً

            if (string.IsNullOrWhiteSpace(user.RefreshTokenHash))
                return Ok();

            bool refreshValid = BCrypt.Net.BCrypt.Verify(request.RefreshToken, user.RefreshTokenHash);
            if (!refreshValid)
                return Ok();

            user.RefreshTokenRevokedAt = DateTime.UtcNow;

            // حفظ الإلغاء بقاعدة البيانات
            await _context.SaveChangesAsync();

            return Ok("Logged out successfully");
        }

        // دالة واحدة لتوليد الـ Access Token (تُستعمل في Login و Refresh)
        private string GenerateAccessToken(User user)
        {
            var claims = new[]
            {
                new Claim(ClaimTypes.NameIdentifier, user.UserId.ToString()),
                new Claim(ClaimTypes.Email, user.UserName),
                // 1. هذا للـ ASP.NET Core (يقبل الاسم "Admin" في [Authorize])
                new Claim(ClaimTypes.Role, user.Role.RoleName),

                // 2. هذا للفرونت إند (ليقرأ منه الـ RoleId كما كان يفعل سابقاً)
                new Claim("RoleId", user.RoleId.ToString()),
                new Claim(ClaimTypes.Name, user.FullName.ToString())
            };

            // المفتاح يجي من User Secrets (تطوير) أو Environment Variables (إنتاج)
            var jwtKey = _config["Jwt:Key"]
                ?? throw new InvalidOperationException("Jwt:Key is not configured.");

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: JwtIssuer,
                audience: JwtAudience,
                claims: claims,
                expires: DateTime.UtcNow.Add(AccessTokenLifetime),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }

        private static string GenerateRefreshToken()
        {
            var bytes = new byte[64];
            using var rng = RandomNumberGenerator.Create();
            rng.GetBytes(bytes);
            return Convert.ToBase64String(bytes);
        }
    }
}
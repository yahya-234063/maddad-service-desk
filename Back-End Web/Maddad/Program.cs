
////using Maddad.Authorization;
////using Maddad.Models;
////using Maddad.Services;
////using Microsoft.AspNetCore.Authentication.JwtBearer;
////using Microsoft.AspNetCore.Authorization;
////using Microsoft.AspNetCore.RateLimiting;
////using Microsoft.EntityFrameworkCore;
////using Microsoft.IdentityModel.Tokens;
////using Microsoft.OpenApi.Models;
////using System.IdentityModel.Tokens.Jwt;
////using System.Text;
////using System.Threading.RateLimiting;



////var builder = WebApplication.CreateBuilder(args);

////var ConnectionString = builder.Configuration.GetConnectionString("DefaultConnection");
////builder.Services.AddDbContext<MaddadContext>(option => option.UseSqlServer(ConnectionString));

////builder.Services.AddScoped<IAssetAssignmentService, AssetAssignmentService>();
////builder.Services.AddScoped<ITicketWorkflowService, TicketWorkflowService>();

////builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
////    .AddJwtBearer(options =>
////    {
////        // TokenValidationParameters define how incoming JWTs will be validated.
////        options.TokenValidationParameters = new TokenValidationParameters
////        {
////            // Ensures the token was issued by a trusted issuer.
////            ValidateIssuer = true,


////            // Ensures the token is intended for this API (audience check).
////            ValidateAudience = true,


////            // Ensures the token has not expired.
////            ValidateLifetime = true,


////            // Ensures the token signature is valid and was signed by the API.
////            ValidateIssuerSigningKey = true,


////            // The expected issuer value.
////            // This must match the issuer used when creating the JWT.
////            ValidIssuer = "Maddad.AuthService",


////            // The expected audience value.
////            // This must match the audience used when creating the JWT.
////            ValidAudience = "Maddad.Clients",


////            // The secret key used to validate the JWT signature.
////            // This must be the same key used when generating the token.
////            IssuerSigningKey = new SymmetricSecurityKey(
////                Encoding.UTF8.GetBytes("THIS_IS_A_VERY_SECRET_KEY_123456")),

////            ClockSkew = TimeSpan.Zero
////        };
////    });


////builder.Services.AddAuthorization();

////// Add services to the container.
////builder.Services.AddRateLimiter(options =>
////{
////    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;

////    options.AddPolicy("AuthLimiter", httpContext =>
////    {
////        var ip = httpContext.Connection.RemoteIpAddress?.ToString() ?? "unknown";

////        return RateLimitPartition.GetFixedWindowLimiter(
////            partitionKey: ip,
////            factory: _ => new FixedWindowRateLimiterOptions
////            {
////                PermitLimit = 5,
////                Window = TimeSpan.FromMinutes(1),
////                QueueLimit = 0
////            });
////    });
////});
////builder.Services.AddCors(options =>
////{
////    options.AddPolicy("MaddadFrontend", policy =>
////        policy.WithOrigins("http://localhost:5173")   // عنوان الفرونت بالضبط
////              .AllowAnyHeader()                       // مثل Authorization و Content-Type
////              .AllowAnyMethod());                     // GET, POST, PUT, DELETE
////});
////builder.Services.AddControllers();

////// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
////builder.Services.AddEndpointsApiExplorer();

////// Enables Swagger UI for testing and documentation.
////// Register Swagger generator and customize its behavior.
////builder.Services.AddSwaggerGen(options =>
////{
////    // ===============================
////    // 1) Define the JWT Bearer security scheme
////    // ===============================
////    //
////    // This tells Swagger that our API uses JWT Bearer authentication
////    // through the HTTP Authorization header.
////    options.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
////    {
////        // The name of the HTTP header where the token will be sent.
////        Name = "Authorization",


////        // Indicates this is an HTTP authentication scheme.
////        Type = SecuritySchemeType.Http,


////        // Specifies the authentication scheme name.
////        // Must be exactly "Bearer" for JWT Bearer tokens.
////        Scheme = "Bearer",


////        // Optional metadata to describe the token format.
////        BearerFormat = "JWT",


////        // Specifies that the token is sent in the request header.
////        In = ParameterLocation.Header,


////        // Text shown in Swagger UI to guide the user.
////        Description = "Enter: Bearer {your JWT token}"
////    });


////    // ===============================
////    // 2) Require the Bearer scheme for secured endpoints
////    // ===============================
////    //
////    // This tells Swagger that endpoints protected by [Authorize]
////    // require the Bearer token defined above.
////    options.AddSecurityRequirement(new OpenApiSecurityRequirement
////    {
////        {
////            new OpenApiSecurityScheme
////            {
////                // Reference the previously defined "Bearer" security scheme.
////                Reference = new OpenApiReference
////                {
////                    Type = ReferenceType.SecurityScheme,
////                    Id = "Bearer"
////                }
////            },


////            // No scopes are required for JWT Bearer authentication.
////            // This array is empty because JWT does not use OAuth scopes here.
////            new string[] {}
////        }
////    });
////});

////// 1. تسجيل الـ Handler في نظام الـ DI Container لكي يستطيع جلب قاعدة البيانات _context
////builder.Services.AddScoped<IAuthorizationHandler, AssetAccessHandler>();

////// 2. تسجيل الـ Policy وربطها بالمتطلب
////builder.Services.AddAuthorization(options =>
////{
////    options.AddPolicy("CanAccessAsset", policy =>
////        policy.Requirements.Add(new AssetAccessRequirement()));
////});

////var app = builder.Build();

////// ==========================================
////// HTTP Request Pipeline (الترتيب الصحيح جداً)
////// ==========================================

////if (app.Environment.IsDevelopment())
////{
////    app.UseSwagger();
////    app.UseSwaggerUI();
////}

////// إعادة التوجيه إلى HTTPS يجب أن تكون في البداية لتصحيح البروتوكول فوراً
////app.UseHttpsRedirection();

////// تفعيل الملفات الثابتة (wwwroot) لتخدم الصور بالبروتوكول الصحيح
////app.UseStaticFiles();

////app.UseCors("MaddadFrontend");
////app.UseRateLimiter();

////app.Use(async (context, next) =>
////{
////    await next();

////    if (context.Response.StatusCode == StatusCodes.Status429TooManyRequests)
////    {
////        await context.Response.WriteAsync("Too many login attempts. Please try again later.");
////    }
////});

////app.UseAuthentication();
////app.UseAuthorization();

////app.MapControllers();

////app.Run();

//////// Configure the HTTP request pipeline.
//////if (app.Environment.IsDevelopment())
//////{
//////    app.UseSwagger();
//////    app.UseSwaggerUI();
//////}

//////app.UseHttpsRedirection();
//////app.UseStaticFiles();
//////app.UseCors("MaddadFrontend");   
//////app.UseRateLimiter();

//////app.Use(async (context, next) =>
//////{
//////    await next();

//////    if (context.Response.StatusCode == StatusCodes.Status429TooManyRequests)
//////    {
//////        await context.Response.WriteAsync("Too many login attempts. Please try again later.");
//////    }
//////});

//////app.UseAuthentication();

//////app.UseAuthorization();

//////app.MapControllers();

//////app.Run();
//using Maddad.Authorization;
//using Maddad.Models;
//using Maddad.Services;
//using Microsoft.AspNetCore.Authentication.JwtBearer;
//using Microsoft.AspNetCore.Authorization;
//using Microsoft.AspNetCore.RateLimiting;
//using Microsoft.EntityFrameworkCore;
//using Microsoft.IdentityModel.Tokens;
//using Microsoft.OpenApi.Models;
//using System.IdentityModel.Tokens.Jwt;
//using System.Text;
//using System.Threading.RateLimiting;



//var builder = WebApplication.CreateBuilder(args);

//var ConnectionString = builder.Configuration.GetConnectionString("DefaultConnection");
//builder.Services.AddDbContext<MaddadContext>(option => option.UseSqlServer(ConnectionString));

//builder.Services.AddScoped<IAssetAssignmentService, AssetAssignmentService>();
//builder.Services.AddScoped<ITicketWorkflowService, TicketWorkflowService>();

//// المفتاح السري يجي من User Secrets (تطوير) أو Environment Variables (إنتاج)
//var jwtKey = builder.Configuration["Jwt:Key"]
//    ?? throw new InvalidOperationException("Jwt:Key is not configured.");

//builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
//    .AddJwtBearer(options =>
//    {
//        // TokenValidationParameters define how incoming JWTs will be validated.
//        options.TokenValidationParameters = new TokenValidationParameters
//        {
//            // Ensures the token was issued by a trusted issuer.
//            ValidateIssuer = true,


//            // Ensures the token is intended for this API (audience check).
//            ValidateAudience = true,


//            // Ensures the token has not expired.
//            ValidateLifetime = true,


//            // Ensures the token signature is valid and was signed by the API.
//            ValidateIssuerSigningKey = true,


//            // The expected issuer value.
//            // This must match the issuer used when creating the JWT.
//            ValidIssuer = "Maddad.AuthService",


//            // The expected audience value.
//            // This must match the audience used when creating the JWT.
//            ValidAudience = "Maddad.Clients",


//            // The secret key used to validate the JWT signature.
//            // This must be the same key used when generating the token.
//            IssuerSigningKey = new SymmetricSecurityKey(
//                Encoding.UTF8.GetBytes(jwtKey)),

//            ClockSkew = TimeSpan.Zero
//        };
//    });


//builder.Services.AddAuthorization();

//// Add services to the container.
//builder.Services.AddRateLimiter(options =>
//{
//    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;

//    options.AddPolicy("AuthLimiter", httpContext =>
//    {
//        var ip = httpContext.Connection.RemoteIpAddress?.ToString() ?? "unknown";

//        return RateLimitPartition.GetFixedWindowLimiter(
//            partitionKey: ip,
//            factory: _ => new FixedWindowRateLimiterOptions
//            {
//                PermitLimit = 5,
//                Window = TimeSpan.FromMinutes(1),
//                QueueLimit = 0
//            });
//    });
//});
//builder.Services.AddCors(options =>
//{
//    options.AddPolicy("MaddadFrontend", policy =>
//        policy.WithOrigins("http://localhost:5173")   // عنوان الفرونت بالضبط
//              .AllowAnyHeader()                       // مثل Authorization و Content-Type
//              .AllowAnyMethod());                     // GET, POST, PUT, DELETE
//});
//builder.Services.AddControllers();

//// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
//builder.Services.AddEndpointsApiExplorer();

//// Enables Swagger UI for testing and documentation.
//// Register Swagger generator and customize its behavior.
//builder.Services.AddSwaggerGen(options =>
//{
//    // ===============================
//    // 1) Define the JWT Bearer security scheme
//    // ===============================
//    //
//    // This tells Swagger that our API uses JWT Bearer authentication
//    // through the HTTP Authorization header.
//    options.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
//    {
//        // The name of the HTTP header where the token will be sent.
//        Name = "Authorization",


//        // Indicates this is an HTTP authentication scheme.
//        Type = SecuritySchemeType.Http,


//        // Specifies the authentication scheme name.
//        // Must be exactly "Bearer" for JWT Bearer tokens.
//        Scheme = "Bearer",


//        // Optional metadata to describe the token format.
//        BearerFormat = "JWT",


//        // Specifies that the token is sent in the request header.
//        In = ParameterLocation.Header,


//        // Text shown in Swagger UI to guide the user.
//        Description = "Enter: Bearer {your JWT token}"
//    });


//    // ===============================
//    // 2) Require the Bearer scheme for secured endpoints
//    // ===============================
//    //
//    // This tells Swagger that endpoints protected by [Authorize]
//    // require the Bearer token defined above.
//    options.AddSecurityRequirement(new OpenApiSecurityRequirement
//    {
//        {
//            new OpenApiSecurityScheme
//            {
//                // Reference the previously defined "Bearer" security scheme.
//                Reference = new OpenApiReference
//                {
//                    Type = ReferenceType.SecurityScheme,
//                    Id = "Bearer"
//                }
//            },


//            // No scopes are required for JWT Bearer authentication.
//            // This array is empty because JWT does not use OAuth scopes here.
//            new string[] {}
//        }
//    });
//});

//// 1. تسجيل الـ Handler في نظام الـ DI Container لكي يستطيع جلب قاعدة البيانات _context
//builder.Services.AddScoped<IAuthorizationHandler, AssetAccessHandler>();

//// 2. تسجيل الـ Policy وربطها بالمتطلب
//builder.Services.AddAuthorization(options =>
//{
//    options.AddPolicy("CanAccessAsset", policy =>
//        policy.Requirements.Add(new AssetAccessRequirement()));
//});

//var app = builder.Build();

//// ==========================================
//// HTTP Request Pipeline (الترتيب الصحيح جداً)
//// ==========================================

//app.UseSwagger();
//app.UseSwaggerUI();

//// إعادة التوجيه إلى HTTPS يجب أن تكون في البداية لتصحيح البروتوكول فوراً
//app.UseHttpsRedirection();

//// تفعيل الملفات الثابتة (wwwroot) لتخدم الصور بالبروتوكول الصحيح
//app.UseStaticFiles();

//app.UseCors("MaddadFrontend");
//app.UseRateLimiter();

//app.Use(async (context, next) =>
//{
//    await next();

//    if (context.Response.StatusCode == StatusCodes.Status429TooManyRequests)
//    {
//        await context.Response.WriteAsync("Too many login attempts. Please try again later.");
//    }
//});

//app.UseAuthentication();
//app.UseAuthorization();

//app.MapControllers();

//app.Run();using Maddad.Authorization;
using Maddad.Authorization;
using Maddad.Models;
using Maddad.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.HttpOverrides;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using System.Text;
using System.Threading.RateLimiting;

var builder = WebApplication.CreateBuilder(args);

// 1) قاعدة البيانات
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection")
    ?? throw new InvalidOperationException("DefaultConnection is not configured.");

builder.Services.AddDbContext<MaddadContext>(option => option.UseSqlServer(connectionString));

// 2) الخدمات
builder.Services.AddScoped<IAssetAssignmentService, AssetAssignmentService>();
builder.Services.AddScoped<ITicketWorkflowService, TicketWorkflowService>();

// 3) مفتاح JWT (يجي من User Secrets بالتطوير، أو appsettings.Production.json / Env Vars بالإنتاج)
var jwtKey = builder.Configuration["Jwt:Key"]
    ?? throw new InvalidOperationException("Jwt:Key is not configured.");

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = "Maddad.AuthService",
            ValidAudience = "Maddad.Clients",
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey)),
            ClockSkew = TimeSpan.Zero
        };
    });

// 4) السياسات والـ Authorization
builder.Services.AddScoped<IAuthorizationHandler, AssetAccessHandler>();

builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("CanAccessAsset", policy =>
        policy.Requirements.Add(new AssetAccessRequirement()));
});

// 5) Rate Limiting (5 محاولات دخول بالدقيقة لكل IP)
builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;

    options.AddPolicy("AuthLimiter", httpContext =>
    {
        var ip = httpContext.Connection.RemoteIpAddress?.ToString() ?? "unknown";

        return RateLimitPartition.GetFixedWindowLimiter(
            partitionKey: ip,
            factory: _ => new FixedWindowRateLimiterOptions
            {
                PermitLimit = 5,
                Window = TimeSpan.FromMinutes(1),
                QueueLimit = 0
            });
    });
});

// 6) CORS (للديمو مفتوح؛ لاحقاً قيّده بدومين الفرونت)
builder.Services.AddCors(options =>
{
    options.AddPolicy("MaddadFrontend", policy =>
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod());
});

// 7) Controllers + Swagger
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();

builder.Services.AddSwaggerGen(options =>
{
    options.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Name = "Authorization",
        Type = SecuritySchemeType.Http,
        Scheme = "Bearer",
        BearerFormat = "JWT",
        In = ParameterLocation.Header,
        Description = "Enter: Bearer {your JWT token}"
    });

    options.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference
                {
                    Type = ReferenceType.SecurityScheme,
                    Id = "Bearer"
                }
            },
            new string[] {}
        }
    });
});

// 8) دعم Reverse Proxy تبع MonsterASP (مهم للـ IP الحقيقي والـ HTTPS)
builder.Services.Configure<ForwardedHeadersOptions>(options =>
{
    options.ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto;
});

var app = builder.Build();

// 9) Pipeline
app.UseForwardedHeaders();

// Swagger مفعّل للديمو (محلياً وعلى الاستضافة)
app.UseSwagger();
app.UseSwaggerUI();

// ملاحظة: UseHttpsRedirection معطّل مقصود لأن MonsterASP يدير SSL خلف Proxy
// app.UseHttpsRedirection();

app.UseStaticFiles();

app.UseCors("MaddadFrontend");
app.UseRateLimiter();

app.Use(async (context, next) =>
{
    await next();

    if (context.Response.StatusCode == StatusCodes.Status429TooManyRequests)
    {
        await context.Response.WriteAsync("Too many login attempts. Please try again later.");
    }
});

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();
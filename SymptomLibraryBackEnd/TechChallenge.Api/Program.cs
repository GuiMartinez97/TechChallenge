
using TechChallenge.Domain.Interfaces.Repositories;
using TechChallenge.Domain.Interfaces.Services;
using TechChallenge.Domain.Services;
using TechChallenge.Infra.DataStorage;
using TechChallenge.Infra.Repositories;

var builder = WebApplication.CreateBuilder(args);
var allowAny = "AllowAny";

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddCors(options =>
{
    options.AddPolicy(name: allowAny,
                      policy =>
                      {
                          policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader();
                      });
});

builder.Services.AddSingleton<IDiseaseService, DiseaseService>();
builder.Services.AddSingleton<ISymptomService, SymptomService>();

builder.Services.AddSingleton<IDiseaseRepository, DiseaseRepository>();
builder.Services.AddSingleton<ISymptomRepository, SymptomRepository>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors(allowAny);
app.UseAuthorization();

app.MapControllers();

app.Run();

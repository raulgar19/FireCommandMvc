using FireCommandModels.Services.Interfaces;
using FireCommandMvc.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllersWithViews();

builder.Services.AddTransient<ICommunicationService, CommunicationService>();
builder.Services.AddTransient<IDashboardService, DashboardService>();
builder.Services.AddTransient<IEquipmentService, EquipmentService>();
builder.Services.AddTransient<IIncidentService, IncidentService>();
builder.Services.AddTransient<IPersonnelService, PersonnelService>();
builder.Services.AddTransient<IRiskZoneService, RiskZoneService>();
builder.Services.AddTransient<ITelegramService, TelegramService>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseRouting();

app.UseAuthorization();

app.MapStaticAssets();

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Dashboard}/{action=Dashboard}/{id?}")
    .WithStaticAssets();


app.Run();

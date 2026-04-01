using FireCommandModels.Models;
using FireCommandModels.Models.ViewModels;
using FireCommandModels.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace FireCommandMvc.Controllers
{
    public class RiskZoneController : Controller
    {
        private readonly IRiskZoneService riskZoneService;
        private readonly IConfiguration configuration;

        public RiskZoneController(IRiskZoneService riskZoneService, IConfiguration configuration)
        {
            this.riskZoneService = riskZoneService;
            this.configuration = configuration;
        }

        public async Task<IActionResult> RiskZone()
        {
            RiskZoneViewModel viewModel = await this.riskZoneService.GetRiskZonesInfoAsync();

            ViewBag.StationsJson = System.Text.Json.JsonSerializer.Serialize(viewModel.Stations);

            ViewBag.WeatherApiKey = configuration["OpenWeather:ApiKey"];

            return View(viewModel);
        }

        [HttpPost]
        public async Task<IActionResult> Create(RiskZone riskZone, string LatString, string LngString)
        {
            string latCorregida = LatString.Replace(".", ",");
            riskZone.Latitude = double.Parse(latCorregida);

            string lngCorregida = LngString.Replace(".", ",");
            riskZone.Longitude = double.Parse(lngCorregida);

            ModelState.Remove("Latitude");
            ModelState.Remove("Longitude");

            await riskZoneService.AddRiskZoneAsync(riskZone);

            return RedirectToAction("RiskZone");
        }

        [HttpPost]
        public async Task<IActionResult> Delete(int id)
        {
            await riskZoneService.DeleteRiskZoneAsync(id);
            return RedirectToAction("RiskZone");
        }
    }
}

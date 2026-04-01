using FireCommandModels.Models;
using FireCommandModels.Models.ViewModels;
using FireCommandModels.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace FireCommandMvc.Controllers
{
    public class DashboardController : Controller
    {
        private IDashboardService dashboardService;
        private IIncidentService incidentService;

        public DashboardController(IDashboardService dashboardService, IIncidentService incidentService)
        {
            this.dashboardService = dashboardService;
            this.incidentService = incidentService;
        }

        public async Task<IActionResult> Dashboard()
        {
            DashboardViewModel viewModel = await this.dashboardService.GetDashboardInfoAsync();

            return View(viewModel);
        }

        [HttpPost]
        public async Task<IActionResult> Dashboard(Incident incident)
        {
            await this.incidentService.AddIncidentAsync(incident);

            return RedirectToAction("Incident", "Incident");
        }
    }
}

using FireCommandModels.Models;
using FireCommandModels.Models.ViewModels;
using FireCommandModels.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace FireCommandMvc.Controllers
{
    public class IncidentController : Controller
    {
        private readonly IIncidentService incidentService;

        public IncidentController(IIncidentService incidentService)
        {
            this.incidentService = incidentService;
        }

        public async Task<IActionResult> Incident()
        {
            IncidentViewModel viewModel = await this.incidentService.GetIncidentsInfoAsync();

            return View(viewModel);
        }

        [HttpPost]
        public async Task<IActionResult> Incident(Incident incident)
        {
            await this.incidentService.AddIncidentAsync(incident);

            return RedirectToAction("Incident");
        }

        [HttpPost]
        public async Task<IActionResult> UpdateIncident(Incident incident)
        {
            await this.incidentService.UpdateIncidentAsync(incident);
            return RedirectToAction("Incident");
        }

        [HttpPost]
        public async Task<IActionResult> DeleteIncident(Incident incident)
        {
            await this.incidentService.DeleteIncidentAsync(incident.Id);
            return RedirectToAction("Incident");
        }
    }
}
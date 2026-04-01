using FireCommandModels.Models.ViewModels;
using FireCommandModels.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace FireCommandMvc.Controllers
{
    public class AnalysisController : Controller
    {
        private IIncidentService incidentService;

        public AnalysisController(IIncidentService incidentService)
        {
            this.incidentService = incidentService;
        }

        public async Task<IActionResult> Analysis()
        {
            AnalysisViewModel viewModel = await this.incidentService.GetAnalysisAsync();

            return View(viewModel);
        }
    }
}

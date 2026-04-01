using FireCommandModels.Models;
using FireCommandModels.Models.ViewModels;
using FireCommandModels.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace FireCommandMvc.Controllers
{
    public class PersonnelController : Controller
    {
        private readonly IPersonnelService personnelService;

        public PersonnelController(IPersonnelService personnelService)
        {
            this.personnelService = personnelService;
        }

        public async Task<IActionResult> Personnel()
        {
            PersonnelViewModel viewModel = await this.personnelService.GetPersonnelInfoAsync();

            return View(viewModel);
        }

        [HttpPost]
        public async Task<IActionResult> Personnel(Personnel person)
        {
            await personnelService.AddPersonnelAsync(person);
            return RedirectToAction("Personnel");
        }

        [HttpPost]
        public async Task<IActionResult> UpdatePersonnel(Personnel person)
        {
            await personnelService.UpdatePersonnelAsync(person);
            return RedirectToAction("Personnel");
        }

        [HttpPost]
        public async Task<IActionResult> DeletePersonnel(Personnel person)
        {
            await personnelService.DeletePersonnelAsync(person.Id);
            return RedirectToAction("Personnel");
        }
    }
}
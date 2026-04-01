using FireCommandModels.Models;
using FireCommandModels.Models.ViewModels;
using FireCommandModels.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace FireCommandMvc.Controllers
{
    public class EquipmentController : Controller
    {
        private readonly IEquipmentService equipmentService;

        public EquipmentController(IEquipmentService equipmentService)
        {
            this.equipmentService = equipmentService;
        }

        public async Task<IActionResult> Equipment()
        {
            EquipmentViewModel viewModel = await this.equipmentService.GetEquipmentInfoAsync();

            return View(viewModel);
        }

        [HttpPost]
        public async Task<IActionResult> Equipment(Equipment equipment)
        {
            await equipmentService.AddEquipmentAsync(equipment);

            return RedirectToAction("Equipment");
        }

        [HttpPost]
        public async Task<IActionResult> UpdateEquipment(Equipment equipment)
        {
            await equipmentService.UpdateEquipmentAsync(equipment);

            return RedirectToAction("Equipment");
        }

        [HttpPost]
        public async Task<IActionResult> DeleteEquipment(Equipment equipment)
        {
            await equipmentService.DeleteEquipmentAsync(equipment.Id);

            return RedirectToAction("Equipment");
        }
    }
}
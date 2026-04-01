using FireCommandModels.Models;
using FireCommandModels.Models.ViewModels;
using FireCommandModels.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace FireCommandMvc.Controllers
{
    public class CommunicationController : Controller
    {
        private ICommunicationService communicationService;

        public CommunicationController(ICommunicationService communicationService)
        {
            this.communicationService = communicationService;
        }

        public async Task<IActionResult> Communication()
        {
            CommunicationViewModel viewModel = await this.communicationService.GetCommunicationsInfoAsync();

            return View(viewModel);
        }

        [HttpPost]
        public async Task<IActionResult> SendMessage(Message message)
        {
            if (string.IsNullOrWhiteSpace(message.Content))
                return BadRequest("El mensaje no puede estar vacío");

            Message newMessage = new Message
            {
                Content = message.Content,
                SentAt = DateTime.Now,
                ChannelId = message.ChannelId
            };

            await communicationService.AddMessageAsync(newMessage);

            return Ok(new { success = true, message = newMessage });
        }
    }
}

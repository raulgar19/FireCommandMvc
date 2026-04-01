using FireCommandModels.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace FireCommandMvc.Controllers
{
    public class TelegramBotController : Controller
    {
        private IConfiguration configuration;
        private ITelegramService telegramService;

        public TelegramBotController(IConfiguration configuration, ITelegramService telegramService)
        {
            this.configuration = configuration;
            this.telegramService = telegramService;
        }

        [HttpPost]
        public async Task<IActionResult> EnviarAlertaMovil([FromForm] bool activar)
        {
            try
            {
                await this.telegramService.SendTelegramMessageAsync(activar.ToString());
                return Json(new { success = true });
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = ex.Message });
            }
        }
    }
}

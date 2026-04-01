using FireCommandModels.Services.Interfaces;
using System.Net.Http.Headers;

namespace FireCommandMvc.Services
{
    public class TelegramService : ITelegramService
    {
        private string ApiUrl;
        private MediaTypeWithQualityHeaderValue header;
        public TelegramService(IConfiguration configuration)
        {
            this.ApiUrl = configuration.GetValue<string>("ApiUrls:FireCommandApi");
            this.header = new MediaTypeWithQualityHeaderValue("application/json");
        }

        private async Task<T> CallApiAsync<T>(string request)
        {
            using (HttpClient client = new HttpClient())
            {
                client.BaseAddress = new Uri(this.ApiUrl);
                client.DefaultRequestHeaders.Accept.Clear();
                client.DefaultRequestHeaders.Accept.Add(this.header);

                HttpResponseMessage response = await client.GetAsync(request);

                if (response.IsSuccessStatusCode)
                {
                    T data = await response.Content.ReadAsAsync<T>();
                    return data;
                }
                else
                {
                    return default(T);
                }
            }
        }

        public async Task SendTelegramMessageAsync(string activar)
        {
            using (HttpClient client = new HttpClient())
            {
                string requestUri = $"api/telegram?activar={activar.ToLower()}";

                client.BaseAddress = new Uri(this.ApiUrl);
                client.DefaultRequestHeaders.Accept.Clear();
                client.DefaultRequestHeaders.Accept.Add(this.header);

                HttpResponseMessage response = await client.PostAsync(requestUri, null);
            }
        }
    }
}
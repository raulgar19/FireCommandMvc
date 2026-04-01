using FireCommandModels.Models;
using FireCommandModels.Models.ViewModels;
using FireCommandModels.Services.Interfaces;
using Newtonsoft.Json;
using System.Net.Http.Headers;
using System.Text;

namespace FireCommandMvc.Services
{
    public class RiskZoneService : IRiskZoneService
    {
        private string ApiUrl;
        private MediaTypeWithQualityHeaderValue header;

        public RiskZoneService(IConfiguration configuration)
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

        public async Task<RiskZoneViewModel> GetRiskZonesInfoAsync()
        {
            string request = "api/riskzones";

            return await this.CallApiAsync<RiskZoneViewModel>(request);
        }

        public async Task AddRiskZoneAsync(RiskZone riskZone)
        {
            using (HttpClient client = new HttpClient())
            {
                string request = "api/riskzones";

                client.BaseAddress = new Uri(this.ApiUrl);
                client.DefaultRequestHeaders.Accept.Clear();
                client.DefaultRequestHeaders.Accept.Add(this.header);

                string json = JsonConvert.SerializeObject(riskZone);

                StringContent content = new StringContent(json, Encoding.UTF8, "application/json");

                HttpResponseMessage response = await client.PostAsync(request, content);
            }
        }

        public async Task DeleteRiskZoneAsync(int id)
        {
            using (HttpClient client = new HttpClient())
            {
                string request = "api/riskzones" + id;

                client.BaseAddress = new Uri(this.ApiUrl);
                client.DefaultRequestHeaders.Accept.Clear();
                client.DefaultRequestHeaders.Accept.Add(this.header);

                HttpResponseMessage response = await client.DeleteAsync(request);
            }
        }
    }
}
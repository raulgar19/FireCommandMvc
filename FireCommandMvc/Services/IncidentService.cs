using FireCommandModels.Models;
using FireCommandModels.Models.ViewModels;
using FireCommandModels.Services.Interfaces;
using Newtonsoft.Json;
using System.Net.Http.Headers;
using System.Text;

namespace FireCommandMvc.Services
{
    public class IncidentService : IIncidentService
    {
        private string ApiUrl;
        private MediaTypeWithQualityHeaderValue header;

        public IncidentService(IConfiguration configuration)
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

        public async Task<IncidentViewModel> GetIncidentsInfoAsync()
        {
            string request = "api/incidents";

            return await this.CallApiAsync<IncidentViewModel>(request);
        }

        public async Task AddIncidentAsync(Incident incident)
        {
            using (HttpClient client = new HttpClient())
            {
                string request = "api/incidents";

                client.BaseAddress = new Uri(this.ApiUrl);
                client.DefaultRequestHeaders.Accept.Clear();
                client.DefaultRequestHeaders.Accept.Add(this.header);

                var json = JsonConvert.SerializeObject(incident);

                StringContent content = new StringContent(json, Encoding.UTF8, "application/json");

                HttpResponseMessage response = await client.PostAsync(request, content);
            }
        }

        public async Task UpdateIncidentAsync(Incident incident)
        {
            using (HttpClient client = new HttpClient())
            {
                string request = "api/incidents";

                client.BaseAddress = new Uri(this.ApiUrl);
                client.DefaultRequestHeaders.Accept.Clear();
                client.DefaultRequestHeaders.Accept.Add(this.header);

                var json = JsonConvert.SerializeObject(incident);

                StringContent content = new StringContent(json, Encoding.UTF8, "application/json");

                HttpResponseMessage response = await client.PutAsync(request, content);
            }
        }

        public async Task DeleteIncidentAsync(int id)
        {
            using (HttpClient client = new HttpClient())
            {
                string request = "api/incidents/" + id;

                client.BaseAddress = new Uri(this.ApiUrl);
                client.DefaultRequestHeaders.Accept.Clear();
                client.DefaultRequestHeaders.Accept.Add(this.header);

                HttpResponseMessage response = await client.DeleteAsync(request);
            }
        }

        public async Task<AnalysisViewModel> GetAnalysisAsync()
        {
            string request = "api/analysis";

            return await this.CallApiAsync<AnalysisViewModel>(request);
        }
    }
}
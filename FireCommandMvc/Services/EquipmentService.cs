using FireCommandModels.Models;
using FireCommandModels.Models.ViewModels;
using FireCommandModels.Services.Interfaces;
using Newtonsoft.Json;
using System.Net.Http.Headers;

namespace FireCommandMvc.Services
{
    public class EquipmentService : IEquipmentService
    {
        private string ApiUrl;
        private MediaTypeWithQualityHeaderValue header;

        public EquipmentService(IConfiguration configuration)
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

        public async Task<EquipmentViewModel> GetEquipmentInfoAsync()
        {
            string request = "api/equipment";

            EquipmentViewModel viewModel = await this.CallApiAsync<EquipmentViewModel>(request);

            return viewModel;
        }

        public async Task AddEquipmentAsync(Equipment equipment)
        {
            using (HttpClient client = new HttpClient())
            {
                string request = "api/equipment";

                client.BaseAddress = new Uri(this.ApiUrl);
                client.DefaultRequestHeaders.Accept.Clear();
                client.DefaultRequestHeaders.Accept.Add(this.header);

                string json = JsonConvert.SerializeObject(equipment);

                StringContent content = new StringContent(json, System.Text.Encoding.UTF8, "application/json");

                HttpResponseMessage response = await client.PostAsync(request, content);
            }
        }

        public async Task UpdateEquipmentAsync(Equipment equipment)
        {
            using (HttpClient client = new HttpClient())
            {
                string request = "api/equipment";

                client.BaseAddress = new Uri(this.ApiUrl);
                client.DefaultRequestHeaders.Accept.Clear();
                client.DefaultRequestHeaders.Accept.Add(this.header);

                string json = JsonConvert.SerializeObject(equipment);

                StringContent content = new StringContent(json, System.Text.Encoding.UTF8, "application/json");

                HttpResponseMessage response = await client.PutAsync(request, content);
            }
        }

        public async Task DeleteEquipmentAsync(int id)
        {
            using (HttpClient client = new HttpClient())
            {
                string request = "api/equipment/" + id;

                client.BaseAddress = new Uri(this.ApiUrl);
                client.DefaultRequestHeaders.Accept.Clear();
                client.DefaultRequestHeaders.Accept.Add(this.header);

                HttpResponseMessage response = await client.DeleteAsync(request);
            }
        }
    }
}

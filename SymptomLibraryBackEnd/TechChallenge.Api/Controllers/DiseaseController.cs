using Microsoft.AspNetCore.Mvc;
using TechChallenge.Domain.Entities;
using TechChallenge.Domain.Interfaces.Services;

namespace TechChallenge.Api.Controllers
{
    [Route("api/disease")]
    [ApiController]
    public class DiseaseController : ControllerBase
    {
        private IDiseaseService DiseaseService { get; set; }

        public DiseaseController(IDiseaseService diseaseService)
        {
            DiseaseService = diseaseService;
        }

        [HttpGet("findAll")]
        public List<Disease> Get()
        {
            return DiseaseService.FindAll();
        }

        [HttpGet("findAll/symptoms")]
        public List<Disease> GetBySymptoms([FromQuery] List<string> symptoms)
        {
            return DiseaseService.GetDiseaseBySymptom(symptoms);
        }

        [HttpPost("create")]
        public Disease Post([FromBody] Disease disease)
        {
            return DiseaseService.Save(disease);
        }
    }
}

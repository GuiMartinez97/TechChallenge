using Microsoft.AspNetCore.Mvc;
using TechChallenge.Domain.Entities;
using TechChallenge.Domain.Interfaces.Services;

namespace TechChallenge.Api.Controllers
{
    [Route("api/symptom")]
    [ApiController]
    public class SymptomController : ControllerBase
    {
        private ISymptomService SymptomService { get; set; }

        public SymptomController(ISymptomService symptomService)
        {
            SymptomService = symptomService;
        }

        [HttpGet("findAll")]
        public List<Symptom> Get()
        {
            return SymptomService.FindAll();
        }

        [HttpPost("create")]
        public Symptom Post([FromBody] Symptom symptom)
        {
            return SymptomService.Save(symptom);
        }
    }
}

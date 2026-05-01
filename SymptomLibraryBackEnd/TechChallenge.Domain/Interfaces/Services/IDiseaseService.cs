
using TechChallenge.Domain.Entities;

namespace TechChallenge.Domain.Interfaces.Services
{
    public interface IDiseaseService : IBaseService<Disease>
    {
        List<Disease> GetDiseaseBySymptom(List<string> symptomsNames);
    }
}

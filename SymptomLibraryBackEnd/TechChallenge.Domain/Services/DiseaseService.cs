

using TechChallenge.Domain.Entities;
using TechChallenge.Domain.Interfaces.Repositories;
using TechChallenge.Domain.Interfaces.Services;

namespace TechChallenge.Domain.Services
{
    public class DiseaseService : BaseService<Disease>, IDiseaseService
    {
        private IDiseaseRepository DiseaseRepository { get; set; }

        public DiseaseService(IDiseaseRepository diseaseRepository) :base(diseaseRepository)
        {
            DiseaseRepository = diseaseRepository;
        }

        public List<Disease> GetDiseaseBySymptom(List<string> symptomsNames)
        {
            return DiseaseRepository.Filter((disease) =>
            {
                return (from symptomsFromCurrentDisease in disease.Symptoms
                       join symptom in symptomsNames on symptomsFromCurrentDisease.Name equals symptom
                       where (symptom != null)
                       select symptomsFromCurrentDisease).Any();
            });
        }
    }
}

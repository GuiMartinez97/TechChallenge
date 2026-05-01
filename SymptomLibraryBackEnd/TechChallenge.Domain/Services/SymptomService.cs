
using TechChallenge.Domain.Entities;
using TechChallenge.Domain.Interfaces.Repositories;
using TechChallenge.Domain.Interfaces.Services;

namespace TechChallenge.Domain.Services
{
    public class SymptomService : BaseService<Symptom>, ISymptomService
    {
        private ISymptomRepository SymptomRepository { get; set; }

        public SymptomService(ISymptomRepository symptomRepository) : base(symptomRepository)
        {
            SymptomRepository = symptomRepository;
        }
    }
}

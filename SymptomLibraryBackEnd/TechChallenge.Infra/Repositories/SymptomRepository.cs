
using TechChallenge.Domain.Entities;
using TechChallenge.Domain.Interfaces.Repositories;
using TechChallenge.Infra.DataStorage;

namespace TechChallenge.Infra.Repositories
{
    public class SymptomRepository : BaseRepository<Symptom>, ISymptomRepository
    {
        public SymptomRepository() : base(new DataStorage<Symptom>())
        {
        }
    }
}

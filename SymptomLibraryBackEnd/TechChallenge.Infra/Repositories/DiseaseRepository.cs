
using TechChallenge.Domain.Entities;
using TechChallenge.Domain.Interfaces.Repositories;
using TechChallenge.Infra.DataStorage;

namespace TechChallenge.Infra.Repositories
{
    public class DiseaseRepository : BaseRepository<Disease>, IDiseaseRepository
    {

        public DiseaseRepository() : base(new DataStorage<Disease>())
        {
        }
    }
}

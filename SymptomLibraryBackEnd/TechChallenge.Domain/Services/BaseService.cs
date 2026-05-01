
using TechChallenge.Domain.Interfaces.Repositories;
using TechChallenge.Domain.Interfaces.Services;

namespace TechChallenge.Domain.Services
{
    public class BaseService<T> : IBaseService<T> where T : class
    {
        private IBaseRepository<T> BaseRepository { get; set; }

        public BaseService(IBaseRepository<T> baseRepository)
        {
            BaseRepository = baseRepository;
        }

        public List<T> FindAll()
        {
            return BaseRepository.FindAll();
        }

        public T Save(T entity)
        {
            return BaseRepository.Save(entity);
        }
    }
}

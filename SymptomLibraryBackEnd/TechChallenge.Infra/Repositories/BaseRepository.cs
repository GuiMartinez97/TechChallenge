
using TechChallenge.Domain.Interfaces.Repositories;
using TechChallenge.Infra.DataStorage;

namespace TechChallenge.Infra.Repositories
{
    public class BaseRepository<T> : IBaseRepository<T> where T : class
    {
        private IDataStorage<T> DataStorage { get; set; }
        public BaseRepository(IDataStorage<T> dataStorage)
        {
            DataStorage = dataStorage;
        }

        public List<T> FindAll()
        {
            return DataStorage.FindAll();
        }

        public T Save(T entity)
        {
            return DataStorage.Save(entity);
        }

        public List<T> Filter(Predicate<T> filter)
        {
            return DataStorage.Filter(filter);
        }
    }
}

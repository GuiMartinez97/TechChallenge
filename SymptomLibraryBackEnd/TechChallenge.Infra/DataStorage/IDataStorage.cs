
namespace TechChallenge.Infra.DataStorage
{
    public interface IDataStorage<T> where T : class
    {
        public T Save(T entity);
        public List<T> Filter(Predicate<T> filter);
        public List<T> FindAll();
    }
}

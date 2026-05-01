
namespace TechChallenge.Infra.DataStorage
{
    public class DataStorage<T> : IDataStorage<T> where T : class
    {
        public List<T> Data { get; set; }

        public DataStorage()
        {
            Data = new List<T>();
        }

        public T Save(T entity)
        {
            Data.Add(entity);
            return entity;
        }

        public List<T> Filter(Predicate<T> filter)
        {
            return Data.FindAll(filter);
        }

        public List<T> FindAll()
        {
            return Data;
        }
    }
}

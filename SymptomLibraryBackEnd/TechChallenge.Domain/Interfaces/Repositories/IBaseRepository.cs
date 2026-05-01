
namespace TechChallenge.Domain.Interfaces.Repositories
{
    public interface IBaseRepository<T> where T : class
    {
        List<T> FindAll();
        List<T> Filter(Predicate<T> filter);
        T Save(T entity);
    }
}

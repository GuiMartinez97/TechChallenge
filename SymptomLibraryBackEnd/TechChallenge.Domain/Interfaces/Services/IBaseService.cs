
namespace TechChallenge.Domain.Interfaces.Services
{
    public interface IBaseService<T> where T : class
    {
        List<T> FindAll();
        T Save(T entity);
    }
}

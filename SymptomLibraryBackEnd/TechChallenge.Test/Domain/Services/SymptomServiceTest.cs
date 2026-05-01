using Microsoft.VisualStudio.TestTools.UnitTesting;
using Moq;
using TechChallenge.Domain.Entities;
using TechChallenge.Domain.Interfaces.Repositories;
using TechChallenge.Domain.Services;
using TechChallenge.Infra.Repositories;
using System.Collections.Generic;

namespace TechChallenge.Test.Domain.Services
{
    [TestClass]
    public class SymptomServiceTest
    {
        [TestMethod]
        public void Save_DefaultSymptom_SymptomPayload()
        {
            //Arrange
            var symptomRepository = new SymptomRepository();
            var symptomService = new SymptomService(symptomRepository);

            var symptomToBeSaved = new Symptom
            {
                Name = "test"
            };

            //Act
            var result = symptomService.Save(symptomToBeSaved);

            //Assert
            Assert.AreEqual(symptomToBeSaved, result);
        }

        [TestMethod]
        public void GetSymptoms_NoFilter_InsertedSymptoms()
        {
            //Arrange
            var symptomRepositoryMock = new Mock<ISymptomRepository>();
            symptomRepositoryMock.Setup(m => m.FindAll()).Returns(new List<Symptom> {new Symptom
            {
                Name = "test"
            }});
            var symptomService = new SymptomService(symptomRepositoryMock.Object);

            //Act
            var result = symptomService.FindAll();

            //Assert
            Assert.IsTrue(result.Count == 1);
        }
    }
}

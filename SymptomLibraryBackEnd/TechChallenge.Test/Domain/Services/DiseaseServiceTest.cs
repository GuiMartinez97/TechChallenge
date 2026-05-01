using Microsoft.VisualStudio.TestTools.UnitTesting;
using TechChallenge.Domain.Entities;
using TechChallenge.Domain.Services;
using TechChallenge.Infra.Repositories;
using System.Collections.Generic;

namespace TechChallenge.Test.Domain.Services
{
    [TestClass]
    public class DiseaseServiceTest
    {
        [TestMethod]
        public void Save_DefaultDisease_DiseasePayload()
        {
            //Arrange
            var diseaseRepository = new DiseaseRepository();
            var diseaseService = new DiseaseService(diseaseRepository);

            var deseaseToBeSaved = new Disease 
            { 
                Name = "teste",
                Symptoms = 
                    new List<Symptom>
                    { 
                        new Symptom
                        {
                            Name =  "teste1"
                        },
                        new Symptom
                        {
                            Name = "teste2"
                        }
                    }
            };

            //Act
            var result = diseaseService.Save(deseaseToBeSaved);

            //Assert
            Assert.AreEqual(deseaseToBeSaved, result);
        }

        [TestMethod]
        public void GetDiseaseBySymptom_SymptomNotAttached_Empty()
        {
            //Arrange
            var diseaseRepository = new DiseaseRepository();
            diseaseRepository.Save(new Disease
            {
                Name = "teste",
                Symptoms =
                    new List<Symptom>
                    {
                        new Symptom
                        {
                            Name =  "SymptomAttached"
                        }
                    }
            });
            var diseaseService = new DiseaseService(diseaseRepository);
            var filter = new List<string>
            {
                "SymptomNotAttached"
            };

            //Act
            var result = diseaseService.GetDiseaseBySymptom(filter);

            //Assert
            Assert.IsTrue(result.Count == 0);
        }
    }
}

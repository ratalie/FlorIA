const { ethers } = require("hardhat");

async function main() {
  console.log("Desplegando contrato VaccinationRegistry...");

  // Obtener el contrato factory
  const VaccinationRegistry = await ethers.getContractFactory("VaccinationRegistry");
  
  // Desplegar el contrato
  const vaccinationRegistry = await VaccinationRegistry.deploy();
  
  // Esperar a que se confirme el deployment
  await vaccinationRegistry.deployed();
  
  console.log("VaccinationRegistry desplegado en:", vaccinationRegistry.address);
  
  // Registrar algunos proveedores de salud de ejemplo
  const [owner] = await ethers.getSigners();
  
  // Ejemplo de proveedores de salud
  const providers = [
    {
      address: "0x1234567890123456789012345678901234567890",
      name: "Hospital General de México",
      license: "HGM-2024-001"
    },
    {
      address: "0x2345678901234567890123456789012345678901",
      name: "Centro de Salud Condesa",
      license: "CSC-2024-002"
    },
    {
      address: "0x3456789012345678901234567890123456789012",
      name: "Clínica de Vacunación Polanco",
      license: "CVP-2024-003"
    }
  ];

  console.log("Registrando proveedores de salud...");
  
  for (const provider of providers) {
    try {
      const tx = await vaccinationRegistry.registerHealthcareProvider(
        provider.address,
        provider.name,
        provider.license
      );
      await tx.wait();
      console.log(`Proveedor registrado: ${provider.name}`);
    } catch (error) {
      console.error(`Error registrando ${provider.name}:`, error.message);
    }
  }
  
  // Guardar información del contrato para la aplicación
  const deploymentInfo = {
    contractAddress: vaccinationRegistry.address,
    deploymentBlock: await ethers.provider.getBlockNumber(),
    deploymentTime: new Date().toISOString(),
    network: await ethers.provider.getNetwork(),
    owner: owner.address,
    providers: providers
  };
  
  console.log("\n=== INFORMACIÓN DE DEPLOYMENT ===");
  console.log(JSON.stringify(deploymentInfo, null, 2));
  
  // Verificar el contrato (opcional, requiere configuración adicional)
  if (process.env.ETHERSCAN_API_KEY) {
    console.log("Esperando confirmaciones para verificación...");
    await vaccinationRegistry.deployTransaction.wait(6);
    
    try {
      await hre.run("verify:verify", {
        address: vaccinationRegistry.address,
        constructorArguments: [],
      });
      console.log("Contrato verificado en Etherscan");
    } catch (error) {
      console.error("Error verificando contrato:", error.message);
    }
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Error en deployment:", error);
    process.exit(1);
  });
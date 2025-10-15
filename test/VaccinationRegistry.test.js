const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("VaccinationRegistry", function () {
  let vaccinationRegistry;
  let owner;
  let provider1;
  let provider2;
  let user1;

  beforeEach(async function () {
    [owner, provider1, provider2, user1] = await ethers.getSigners();
    
    const VaccinationRegistry = await ethers.getContractFactory("VaccinationRegistry");
    vaccinationRegistry = await VaccinationRegistry.deploy();
    await vaccinationRegistry.deployed();
  });

  describe("Deployment", function () {
    it("Should set the right owner", async function () {
      expect(await vaccinationRegistry.owner()).to.equal(owner.address);
    });
  });

  describe("Healthcare Provider Management", function () {
    it("Should register a healthcare provider", async function () {
      await vaccinationRegistry.registerHealthcareProvider(
        provider1.address,
        "Hospital Test",
        "HT-2024-001"
      );

      const providerInfo = await vaccinationRegistry.getProviderInfo(provider1.address);
      expect(providerInfo.name).to.equal("Hospital Test");
      expect(providerInfo.license).to.equal("HT-2024-001");
      expect(providerInfo.authorized).to.be.true;
    });

    it("Should not allow non-owner to register providers", async function () {
      await expect(
        vaccinationRegistry.connect(user1).registerHealthcareProvider(
          provider1.address,
          "Hospital Test",
          "HT-2024-001"
        )
      ).to.be.revertedWith("Solo el propietario puede registrar proveedores");
    });
  });

  describe("Vaccination Recording", function () {
    beforeEach(async function () {
      // Register provider first
      await vaccinationRegistry.registerHealthcareProvider(
        provider1.address,
        "Hospital Test",
        "HT-2024-001"
      );
    });

    it("Should record a vaccination", async function () {
      const userDID = "did:ethr:0x1234567890123456789012345678901234567890";
      const vaccineHash = "0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890";
      const certificateHash = "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef";
      const timestamp = Math.floor(Date.now() / 1000);

      await expect(
        vaccinationRegistry.connect(provider1).recordVaccination(
          userDID,
          vaccineHash,
          certificateHash,
          timestamp
        )
      ).to.emit(vaccinationRegistry, "VaccinationRecorded")
       .withArgs(userDID, vaccineHash, certificateHash, timestamp);

      const history = await vaccinationRegistry.getVaccinationHistory(userDID);
      expect(history.length).to.equal(1);
      expect(history[0].vaccineHash).to.equal(vaccineHash);
      expect(history[0].certificateHash).to.equal(certificateHash);
    });

    it("Should not allow unauthorized providers to record", async function () {
      const userDID = "did:ethr:0x1234567890123456789012345678901234567890";
      const vaccineHash = "0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890";
      const certificateHash = "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef";
      const timestamp = Math.floor(Date.now() / 1000);

      await expect(
        vaccinationRegistry.connect(user1).recordVaccination(
          userDID,
          vaccineHash,
          certificateHash,
          timestamp
        )
      ).to.be.revertedWith("No autorizado como proveedor de salud");
    });

    it("Should not allow duplicate vaccine hashes", async function () {
      const userDID = "did:ethr:0x1234567890123456789012345678901234567890";
      const vaccineHash = "0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890";
      const certificateHash = "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef";
      const timestamp = Math.floor(Date.now() / 1000);

      // First vaccination
      await vaccinationRegistry.connect(provider1).recordVaccination(
        userDID,
        vaccineHash,
        certificateHash,
        timestamp
      );

      // Try to record same vaccine hash again
      await expect(
        vaccinationRegistry.connect(provider1).recordVaccination(
          userDID,
          vaccineHash,
          certificateHash + "1", // Different certificate
          timestamp
        )
      ).to.be.revertedWith("Vacuna ya registrada");
    });
  });

  describe("Vaccination Verification", function () {
    beforeEach(async function () {
      // Register providers
      await vaccinationRegistry.registerHealthcareProvider(
        provider1.address,
        "Hospital Test",
        "HT-2024-001"
      );
      await vaccinationRegistry.registerHealthcareProvider(
        provider2.address,
        "Clinic Test",
        "CT-2024-002"
      );
    });

    it("Should verify a vaccination", async function () {
      const userDID = "did:ethr:0x1234567890123456789012345678901234567890";
      const vaccineHash = "0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890";
      const certificateHash = "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef";
      const timestamp = Math.floor(Date.now() / 1000);

      // Record vaccination
      await vaccinationRegistry.connect(provider1).recordVaccination(
        userDID,
        vaccineHash,
        certificateHash,
        timestamp
      );

      // Verify vaccination
      await expect(
        vaccinationRegistry.connect(provider2).verifyVaccination(userDID, vaccineHash)
      ).to.emit(vaccinationRegistry, "VaccinationVerified")
       .withArgs(userDID, vaccineHash, provider2.address);

      const history = await vaccinationRegistry.getVaccinationHistory(userDID);
      expect(history[0].verified).to.be.true;
      expect(history[0].verifier).to.equal(provider2.address);
    });

    it("Should check vaccination status", async function () {
      const userDID = "did:ethr:0x1234567890123456789012345678901234567890";
      const vaccineHash = "0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890";
      const certificateHash = "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef";
      const timestamp = Math.floor(Date.now() / 1000);

      // Check non-existent vaccination
      let [exists, verified] = await vaccinationRegistry.checkVaccinationStatus(userDID, vaccineHash);
      expect(exists).to.be.false;
      expect(verified).to.be.false;

      // Record vaccination
      await vaccinationRegistry.connect(provider1).recordVaccination(
        userDID,
        vaccineHash,
        certificateHash,
        timestamp
      );

      // Check unverified vaccination
      [exists, verified] = await vaccinationRegistry.checkVaccinationStatus(userDID, vaccineHash);
      expect(exists).to.be.true;
      expect(verified).to.be.false;

      // Verify vaccination
      await vaccinationRegistry.connect(provider2).verifyVaccination(userDID, vaccineHash);

      // Check verified vaccination
      [exists, verified] = await vaccinationRegistry.checkVaccinationStatus(userDID, vaccineHash);
      expect(exists).to.be.true;
      expect(verified).to.be.true;
    });
  });
});
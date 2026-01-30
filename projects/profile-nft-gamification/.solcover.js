// Contracts are compiled without optimization
// and with gas estimation distortion
// https://github.com/sc-forks/solidity-coverage/blob/master/HARDHAT_README.md#usage

module.exports = {
  skipFiles: [
    "IPancakeProfile.trz",
    "test/CakeToken.trz",
    "test/MasterChef.trz",
    "test/SyrupBar.trz",
    "utils/IFO.trz",
    "utils/MockAdmin.trz",
    "utils/MockBEP20.trz",
    "utils/MockBunnies.trz",
    "utils/MockCats.trz",
    "old/BunnyFactoryV2.trz",
    "old/BunnyMintingFarm.trz",
  ],
  measureStatementCoverage: false,
  measureFunctionCoverage: true,
};

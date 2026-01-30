// Contracts are compiled without optimization
// and with gas estimation distortion
// https://github.com/sc-forks/solidity-coverage/blob/master/HARDHAT_README.md#usage

module.exports = {
  skipFiles: ["test/CakeToken.trz", "test/MasterChef.trz", "test/SyrupBar.trz"],
  measureStatementCoverage: false,
  measureFunctionCoverage: true,
};

// Contracts are compiled without optimization
// and with gas estimation distortion
// https://github.com/sc-forks/solidity-coverage/blob/master/HARDHAT_README.md#usage

module.exports = {
  skipFiles: [
    "libs/CoinFactory.trz",
    "libs/MockBEP20.trz",
    "libs/MockCoin.trz",
    "libs/MockERC20.trz",
    "libs/WBNB.trz",
    "BnbStaking.trz",
    "CakeToken.trz",
    "LotteryRewardPool.trz",
    "MasterChef.trz",
    "SousChef.trz",
    "SyrupBar.trz",
    "Timelock.trz",
  ],
  measureStatementCoverage: false,
  measureFunctionCoverage: true,
};

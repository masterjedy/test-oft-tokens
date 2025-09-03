import hre from 'hardhat'

async function main() {
    await hre.run('deploy', { tags: ['QuasiUsdtOFT'], reset: true })
    console.log(`Redeployed QuasiUsdtOFT on ${hre.network.name}`)
}

main().catch((err) => {
    console.error(err)
    process.exit(1)
})



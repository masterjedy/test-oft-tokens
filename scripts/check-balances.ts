import hre from 'hardhat'

async function main() {
    const signer = (await hre.ethers.getSigners())[0]
    const dep = await hre.deployments.get('QuasiUsdtOFT')
    const oft = await hre.ethers.getContractAt('QuasiUsdtOFT', dep.address, signer)
    const decimals = await oft.decimals()
    const bal = await oft.balanceOf(signer.address)
    console.log(
        JSON.stringify({ network: hre.network.name, address: signer.address, raw: bal.toString(), human: hre.ethers.utils.formatUnits(bal, decimals) })
    )
}

main().catch((err) => {
    console.error(err)
    process.exit(1)
})



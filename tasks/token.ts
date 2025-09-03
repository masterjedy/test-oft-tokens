import { task, types } from 'hardhat/config'
import type { HardhatRuntimeEnvironment } from 'hardhat/types'

task('token:mint', 'Mints tokens on the deployed OFT to the given address')
    .addOptionalParam('contract', 'Deployment name of the OFT', 'QuasiUsdtOFT', types.string)
    .addOptionalParam('to', 'Recipient address (defaults to first signer)', undefined, types.string)
    .addParam('amount', 'Amount in human units, e.g. 1000000', undefined, types.string)
    .setAction(async (args: { contract: string; to?: string; amount: string }, hre: HardhatRuntimeEnvironment) => {
        const signer = (await hre.ethers.getSigners())[0]
        const to = args.to ?? signer.address
        const dep = await hre.deployments.get(args.contract)
        const oft = await hre.ethers.getContractAt(args.contract, dep.address, signer)
        const decimals = await oft.decimals()
        const amount = hre.ethers.utils.parseUnits(args.amount, decimals)
        const tx = await oft.mint(to, amount)
        const receipt = await tx.wait()
        console.log(`Minted ${args.amount} to ${to} on ${hre.network.name}. tx: ${receipt.transactionHash}`)
    })

task('token:balance', 'Prints balance of the deployed OFT for given address')
    .addOptionalParam('contract', 'Deployment name of the OFT', 'QuasiUsdtOFT', types.string)
    .addOptionalParam('address', 'Address to check (defaults to first signer)', undefined, types.string)
    .setAction(async (args: { contract: string; address?: string }, hre: HardhatRuntimeEnvironment) => {
        const signer = (await hre.ethers.getSigners())[0]
        const address = args.address ?? signer.address
        const dep = await hre.deployments.get(args.contract)
        const oft = await hre.ethers.getContractAt(args.contract, dep.address, signer)
        const decimals = await oft.decimals()
        const balance = await oft.balanceOf(address)
        console.log(`Balance on ${hre.network.name}: raw=${balance.toString()} human=${hre.ethers.utils.formatUnits(balance, decimals)}`)
    })



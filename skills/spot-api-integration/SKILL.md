---
name: spot-api-integration
description: Integrate or review Orbs Spot advanced orders directly through Order Sink and on-chain RePermit without an Orbs SDK. Use for API-only TWAP, limit, stop-loss, take-profit, order history, or cancellation; use the version-matched SDK skills for SDK integrations and swaps.
---

# Spot API integration

Use this skill when the host needs to construct Spot advanced orders and HTTP requests itself. The authoritative contract and implementation examples are the [API-only advanced orders guide](https://docs.orbs.com/advanced-orders/direct) and its [complete agent instructions](https://docs.orbs.com/advanced-orders/direct/llms.txt). Read them before implementation; the source guide is `content/advanced-orders-direct.md` in `spot-integration-docs`. Also consult the [advanced orders overview](https://docs.orbs.com/advanced-orders/shared) for setup, units and lifecycle. Follow the current guide if it differs from this skill; report unavailable or conflicting requirements rather than inventing them.

This skill covers direct v2 advanced orders; it does not document direct swap integration. For swaps or SDK-based advanced orders, use the corresponding skill bundled with the installed `@orbs-network/spot-ui` or `@orbs-network/spot-react` version. For React provider or hook integrations, load the version-matched `spot-advanced-orders-react-integration` skill from `@orbs-network/spot-react`. For framework-neutral advanced orders use `spot-advanced-orders-integration` from `@orbs-network/spot-ui`. If a user explicitly requests swaps without an SDK, investigate the current supported contract and report any documentation gaps rather than inventing a swap workflow or adding an SDK without authorization.

## Prepare the integration

Inspect the existing app and reuse its wallet, RPC, token registry, market data and UI. Determine the requested strategies, partner and active chain. Use the confirmed partner ID; use `external` when none is confirmed, including when an ID is only suggested or requested. An unknown ID may fall back on `/config` while history rejects it; do not treat a successful config response as confirmation. Verify configuration for that partner and chain and do not treat configuration or submission as proof of activation. Keep account, chain, signer, token addresses and token decimals consistent throughout an attempt. If configuration or market data is unavailable, complete independent work and keep submission disabled.

For the direct API workflow, fetch fresh `/config` with `partner` and `chain` for each order attempt, validate the response and preserve its EIP-712 domain, types and protocol/partner fields. The SDK caches configurations; do not infer its caching policy applies to this direct workflow. Obtain contract addresses and spender from this configuration, not copied examples. Validate the domain and witness chains, protocol addresses and order inputs before wallet transactions or signing. Recheck the live wallet account and chain when the user confirms.

## Implement the lifecycle

- Follow the guide's strategy recipes and validation for TWAP, limit, stop-loss and take-profit. Parse token amounts as integer base-unit strings using each token's decimals; use integer arithmetic. Convert schedule times to the documented units and treat API `slippageBps` as basis points. For TWAP show the actual per-fill amount, signed total and remainder before signing.
- For native input, use the verified wrapped token and confirm the wrap. Read allowance for the configured RePermit contract, obtain any necessary approval and verify the confirmed allowance before signing. The host owns wallet prompts, gas and transaction receipts.
- Sign the configured EIP-712 payload with the order owner's wallet, then submit the exact same order unchanged. Require both HTTP and API success and a valid returned `signedOrder`. Retain its order hash, original verifying contract and cancellation metadata for tracking; acceptance means submitted, not filled. Never log credentials, complete signatures or signed payloads in routine logs.
- Fetch v2 history using `swapper`, `chainId` and `exchange` (the partner ID); follow the direct guide rather than assuming SDK legacy-order or pagination behavior. Track partial fills and execution status. On an ambiguous submission result, reconcile history and account state before another attempt; an absent order in one response does not prove it was never accepted.
- Cancellation is an on-chain RePermit transaction using the order's `metadata.repermitDigest`, not its Order Sink hash. Use the original order's verified contract and owner, confirm the receipt and refresh history until it reflects the outcome. Prior fills remain executed.

## Verify

Use local fixtures and offline test keys to exercise payload construction, strategy units and rounding, invalid configuration, wrong chain, insufficient allowance, rejected signatures, ambiguous submissions, history, partial fills and cancellation. Use read-only requests for confirmed partner/chain configuration and report anything unavailable. A funded live order, wrap, approval or cancellation requires a separate explicit request specifying the wallet, network, actions and spending limits; never ask for private keys or seed phrases. Follow the guide's acceptance checklist only within that authorization and report unverified live behavior.

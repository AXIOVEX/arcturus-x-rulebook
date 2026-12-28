# Part 4: Technical Conformance for Connectors

Part of the Arcturus-X Rulebook, Version 1 (in preparation).

Status: Version 1 is in preparation and has not been released.
No rule in this rulebook is in force for any participant until
the owner of Axiovex Systems, LLC releases a version of the
rulebook and the participant signs a participation agreement
under that released version.

Arcturus-X runs on Eclipse Tractus-X open source technology,
operated by Axiovex Systems, LLC. A participant exchanges
through a connector running that technology, by one of the
two doors below.

## The two doors

A participant connects in one of two ways:

- Self-hosted: through its own connector on its own
  infrastructure, under its own identity.
- Hosted: through a hosted connector the operator runs for it
  as its own isolated instance, under the participant's own
  identity, with its own wallet, database, and vault scope.

Operation of a hosted connector gives the operator no usage
right in the participant's data, beyond what operating that
connector requires. Every operator act on a hosted connector
is written to the participant's own stream in the chained
logs (Part 5).

## Refusal at the protocol layer

A connector presenting a suspended or revoked credential
cannot negotiate. Suspension and revocation are stated in
Part 2; their effect lands here, at the protocol layer,
before any exchange begins. A departed participant's
connector can no longer negotiate.

## How conformance is judged on this network

The certifier on Arcturus-X is Axiovex Systems, LLC, stated
plainly wherever the network is named. Conformance of a
connector and an identity to this framework is judged by the
framework's own checks, administered by the operator in that
certifier role. No Catena-X conformity assessment applies on
this network, and no credential on this network asserts one.

## Open points

- Connector versions. The framework sets a version floor for
  the connector technology, not a pin. The recorded upgrade
  discipline, which re-checks the release train at each
  framework amendment and before each admission wave, comes
  with the production hosting build and is not yet written.
  This part states the floor rule; the discipline itself is
  an open point.
- Production endpoints. Publicly reachable connector
  endpoints with certificates fit for live exchange are part
  of the production hosting build, which is not yet built
  (Part 1). The connector endpoints standing today belong to
  the demonstration network.
- Hosted door obligations. The hosted connector's isolation
  and the operator's duties are defined above. Whether
  operating hosted connectors for real organizations raises
  insurance or liability positions the participation
  agreement must carry is an open question, reserved to the
  counsel review named in Part 1.

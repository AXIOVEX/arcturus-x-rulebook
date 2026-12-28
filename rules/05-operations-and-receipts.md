# Part 5: Operations and Receipts

Part of the Arcturus-X Rulebook, Version 1 (in preparation).

Status: Version 1 is in preparation and has not been released.
No rule in this rulebook is in force for any participant until
the owner of Axiovex Systems, LLC releases a version of the
rulebook and the participant signs a participation agreement
under that released version.

## What the operator runs

Axiovex Systems, LLC, as operator, runs the participant
registry, the identity issuer, and the directory, and records
network acts in the chained logs. Issuance, suspension, and
revocation of identities and credentials (Part 2) are network
acts, recorded as they happen. Every operator act on a hosted
connector is written to that participant's own stream in the
chained logs.

## Receipts and chains

Every exchange writes its record into the chained logs:
offers and negotiations in one stream family, transfers and
receipts in another.

A reception exists only after its transfer receipt has been
appended to the chained record. A failed receipt append
leaves no reception, and no received data surfaces anywhere
without one.

Both chains verify by recomputation over their full history.
A chain that does not verify is a network incident, not a
display state.

## Each partition names its network

A platform partition binds to exactly one dataspace network,
recorded as the partition's own attribute. Solve and query
eligibility resolves the network from the partition, never
from a request: a request parameter naming a network changes
nothing, and a reception from a network the caller's
partition is not bound to is refused.

The Demo partition binds to the demonstration network. The
program partition binds to Arcturus-X when Arcturus-X
operates under the preconditions in Part 1; until then it
binds to the demonstration network, and its records say so.

## The demonstration network is not Arcturus-X

Every participant, identity, and credential on the
demonstration network belongs to a fictional organization or
to Axiovex's own demonstration operations. None of it carries
to Arcturus-X: no demonstration participant becomes a
participant, no demonstration credential authorizes anything,
and no demonstration identifier is reused as a real
organization's. Arcturus-X identities are issued fresh, under
signed agreements, to real organizations only.

## Open points

Arcturus-X does not yet have a registry or issuer of its own
standing. The only registry and issuer in operation today are
the demonstration network's, and the distinct Arcturus-X
registry and issuer are an open precondition to the first
real participation (Part 1), together with the production
hosting build. The operations described in this part are the
rules the production environment will run under; they are
not a description of a production environment that exists
today.

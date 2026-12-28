# Part 3: Data Policy and Usage

Part of the Arcturus-X Rulebook, Version 1 (in preparation).

Status: Version 1 is in preparation and has not been released.
No rule in this rulebook is in force for any participant until
the owner of Axiovex Systems, LLC releases a version of the
rulebook and the participant signs a participation agreement
under that released version.

## Product families and the people-data fence

Products exchanged on Arcturus-X belong to the registered
product families: the organization capability picture, the
aggregate capacity picture, and the plan family.

Identified people data never crosses. A product definition or
an asset whose classification carries identified people data
is refused at definition registration and again at asset
registration, before any connector is handed the asset.

## Policy classes

A sharing grant uses exactly one policy class:

- Named counterparty: the audience is one or more explicitly
  named participants.
- Program members: the audience is the set of organizations
  that are current parties to the named program agreement for
  the stated purpose.
- Demonstration: resolvable only inside the Demo partition,
  never for a real organization.

There is no everyone audience, no public audience, and no
discovery audience on this network.

## Agreement purposes and grants

Every exchange runs under an agreement purpose recorded in
machine readable form on the agreement record. A sharing
grant authorizes new negotiations only while its agreement is
in force and covers the purpose. Grant creation refuses, and
names the missing element, where the agreement record carries
no machine readable purpose.

Cohorts decide what they share and configure that sharing in
their own enterprise systems, mappings included. The
platform's sharing surfaces record the participant's own
configuration and do not widen it.

## The small-cell floors

An aggregate is computed and offered only under the standing
floors:

- No matcher cell below 8 organizations.
- No anonymous release below 15.
- Aggregates only at 5 or more organizations and 5 or more
  people.
- Suppression where a single organization dominates a cell
  above 60 percent.

An aggregate that fails a floor is not computed into an
asset.

## The custody rule

Arcturus's own server never shares or pools cohort data. The
dataspace is the only data share path between cohorts. Only
data received and receipted through a connector qualifies for
query and for the solver engine.

A participant's data sits in the platform's own store only as
that participant's working data; its presence there makes it
no more shared than a file on the participant's own server.
Computation that combines stored data across organizations
inside the server is prohibited architecture on this network,
in every partition.

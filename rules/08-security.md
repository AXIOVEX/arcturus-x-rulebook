# Part 8: Security

Part of the Arcturus-X Rulebook, Version 1 (in preparation).

Status: Version 1 is in preparation and has not been released.
No rule in this rulebook is in force for any participant until
the owner of Axiovex Systems, LLC releases a version of the
rulebook and the participant signs a participation agreement
under that released version.

## The operator's access is limited by rule

The operator may not read, use, or compute over a
participant's data beyond what operating that participant's
hosted connector requires (Part 6). The operator may not
admit data to query or to the solver except under Part 3,
and may not change a participant's sharing configuration.
These limits are framework rules, not courtesies.

## Hosted connector isolation

A hosted connector runs as the participant's own isolated
instance, under the participant's own identity, with its own
wallet, database, and vault scope (Part 4). Every operator
act on a hosted connector is written to the participant's own
stream in the chained logs, where the participant's own
record shows it.

## Credential refusal

A suspended or revoked credential refuses at the protocol
layer: a connector presenting one cannot negotiate (Part 2).
Suspension and revocation are recorded network acts with the
reason class stated, so a refusal can always be traced to the
act that caused it.

## Key and secret custody

The production network runs on a persistent, sealed vault, so
a host restart loses no secret. Signing keys and issuer keys
are held under a recorded backup and recovery procedure the
operator controls, proven by a recovery drill on the
production environment before any real admission. The
operator's own admin credentials are generated at
provisioning, held in the production vault, and recoverable
by the recorded path.

## Open points, stated plainly

None of the custody requirements above is in its production
form today:

- The demonstration environment's vaults run in dev mode and
  keep their secrets in memory. On December 27, 2026, a host
  reboot wiped those secrets, and one issuer signing key
  survived only because a backup file from the build happened
  to exist. That event is the recorded evidence for the
  sealed vault and recovery preconditions in Part 1, and both
  are still open.
- Custody of the operator's own admin credentials is proven
  only in demonstration form, on demonstration
  infrastructure. Its production form is an open
  precondition.

No real organization is admitted until these points close.
This part states the custody the production network will run
under; it does not describe a production security posture
that exists today.

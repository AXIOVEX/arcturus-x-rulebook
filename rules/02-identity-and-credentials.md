# Part 2: Identity and Credentials

Part of the Arcturus-X Rulebook, Version 1 (in preparation).

Status: Version 1 is in preparation and has not been released.
No rule in this rulebook is in force for any participant until
the owner of Axiovex Systems, LLC releases a version of the
rulebook and the participant signs a participation agreement
under that released version.

Arcturus-X is operated by Axiovex Systems, LLC, which is also
the certifier on the network. The identities and credentials
the network trusts are the ones Axiovex issues.

## What the operator issues on admission

On admission, the operator's issuer creates the participant's
identity:

- A decentralized identifier (DID).
- A participant number in the network's own sequence.
- A registry (directory) entry binding the two.
- The network's credentials for that participant, in four
  families: a membership credential (the holder is a
  participant under a stated agreement), a participant number
  credential, a usage purpose credential (the purposes the
  holder may exchange under), and a data exchange governance
  credential (the holder exchanges under this framework, with
  the framework version stated).

Issuance is recorded as a network act in the chained logs
(Part 5).

## What a credential claims, and what it does not

A credential on Arcturus-X claims exactly this: the operator
issued it to the named holder under this framework, it was in
force at the time it is checked, and the holder is bound by
the framework version it names.

A credential does not claim that any other body has
certified, validated, or endorsed the holder. It is not a
Catena-X Business Partner Number and asserts no standing in
any other network. It asserts nothing about the truth of any
data the holder exchanges. Any wording, in any surface or
document, that gives a credential a wider claim is a defect
against this framework.

## Suspension and revocation

The operator suspends a participant's credentials when the
agreement is suspended, when a dispute is pending under
Part 7 and the suspension condition there is met, or when the
participant asks.

The operator revokes on exit, on agreement termination, or on
a recorded framework breach by the participant.

A suspended or revoked credential refuses at the protocol
layer: a connector presenting one cannot negotiate.
Suspension and revocation are recorded network acts, with the
reason class stated, and the participant is told which act
was taken and why.

## Open points

Two custody matters are preconditions to the first real
participation (Part 1) and are not yet in their production
form:

- Identity recovery still depends on build-era material in
  the demonstration environment. The recorded backup and
  recovery procedure, proven by a drill, is an open
  precondition.
- Custody of the operator's own admin credentials is proven
  only in demonstration form. Production-form custody,
  generated at provisioning and held in the production vault,
  is an open precondition.

Part 8 states the security position behind both points.

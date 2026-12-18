# Content, privacy and data-governance notes

## Website content exclusions

The University of Ibadan, reunion, alumni activities and book-presentation activity are intentionally excluded from this release. They may be considered later if there is a clear, documented reason and appropriate consent or institutional confirmation.

## GDI pilot data

The public website must not host participant-level GDI records, identifiable centre registers, enumerator names, contact details, health details or raw survey exports. The internal analysis environment must retain the raw source separately from cleaned analytical data.

Current cleaning decisions to carry into the next analysis version:

- Preserve the original raw export unchanged.
- Retain the earlier submission where the Matron confirmed a duplicate resend caused by network problems; exclude the later resend from the analytical copy and record the decision in the audit log.
- Treat the `Dementia` value as an enumerator's contextual note explaining the assisted assessment decision, not as a centre identifier or independently verified diagnosis.
- Do not treat `Section 2` or `1` as centre codes without verification. Exclude those values from centre-level identification, but do not delete the underlying assessment records.
- Keep `001` as a provisional centre code, not a verified public centre identity.
- Suppress small categories and review complementary suppression and re-identification risks before publishing aggregates.

## Public claims

The GDI v0.2 remains a field-pilot instrument. Any public description should clearly state that validation and refinement are ongoing. No pilot statistics should be published until recalculated from the deduplicated analytical dataset and approved for disclosure.

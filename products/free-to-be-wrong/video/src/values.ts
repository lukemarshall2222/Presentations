// Every figure on screen comes from check/values.py, which runs jsinfer on the examples and writes check/values.json
// (copied here as src/values.json; tools/values-check.mjs keeps the two equal and checks what the scenes say).
import VJ from './values.json';
export const V = VJ as any;
/** A whole number with thin commas, as the narration says it. */
export const n = (x: number) => x.toLocaleString('en-US');
/** The orders schema's properties, alphabetical as the tool writes them. */
export const OP = V.orders_schema.properties as Record<string, any>;
/** Source excerpts shown in S0702 (kernel/Api.dfy lines 137 to 143, and its compiled Python). */
export const DAFNY = `function Check(root: S.Root, v: J.Json, o: V.Oracles): Result<C.Verdict>
{
  var refused := Admit(root);
  if refused.Some? then Err(refused.value)
  else if !J.WellFormed(v) then Err(NotWellFormed)
  else Ok(C.Check(root, v, o))
}`;
export const PYTHON = `def Check(root, v, o):
    d_0_refused_ = default__.Admit(root)
    if (d_0_refused_).is_Some:
        return Result_Err((d_0_refused_).value)
    elif not(Json.default__.WellFormed(v)):
        return Result_Err(Error_NotWellFormed())
    elif True:
        return Result_Ok(Check.default__.Check(root, v, o))`;

/* RoamWiki launch page: a globe whose land is made of particles.
   Near a pointer or an arriving route, particles turn into letters of the script used in that country.
   Land and country outlines: Natural Earth (public domain). */
(function () {
  "use strict";
  var DATA = {"n":48000,"m":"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paTAlJSSglJSKkpKSYEpKSUFp6Tg1JSSglJSKkpKSYEpKSUFpaRQ1JSSAlNSagpKSYEpKSUFpKRU1JSSAlNTSgpKSaEpKSUFpKRU0JSSAlNSSgpISakgKSUFpqTQVJCSAkNSSgpISakgKSUFpqSUFJCaQkNCSipISaGhICUFhoSUFJCaQkFSSgpMSSmpIDUFhoSUFJCSQkFCSgpMSSmpIDWFhoSUFJiSQkFAagoMCSkpICWFgqCUFJiSUkNAagoNCSkpICWFgoCUVBkSUlJAagoNSSmpICSFgoDUVBgSUlJASgoFAampMCSkhoDUFBqSUlJASAoFAampMCSkpoCUFBoCUlNBSEoFBakpOCSkpoCQVAoCUlNASEgFASkpPASkpoCQFAoCUlNACEhNASEpNASkpoCQlAoCUlNYCEhNASEpFASkpoAQlIoCUlJICEhNASEpFASkpqAQkJoCQlJICEhNASEoFQSEpLAQkBoCQlIoCEhNQSEoBQWEpJAQkJoCQlEoCAhNYSEgJQSEppAQkJoCQlAKCAhNISEgNQSEohAQEJqCQlBKCAhFISEgNQWEohAQEJrCQkBKCAhFISEgNQWEoBQQEIpCQkBKCAhFISEgNIWFoJQQEIpCQkBqCghBISEgFIWEgJQQEIpCQkAKCghBKSAgFIWEgJQQEIpCQkAICgtBKSEgFIWEgBQUEIJCQkAICgkBKSAgFIWkgBAQEIJSQEAoCgkBKSggJIWEgBAQEgJSQEAoCgsBKaggBIWEgBAQEgJSQEEoCgkBISAgBKWAgFAUEgJSUEAICgkBISAoBKSAglAUEgJCQEEICgkBISkkBKSAgFAUEgJCQkEIaAEFISgsBKSEohAUEgpCQkEISAkFoSgkBISEghAQEgpCQFkISElFoagkBISEghCQEgpCQEkISAkFIaAkFISEolCQEgJCUFkICAkFIaAkFISAglAQkgpCQUkoCAkFoSAlFISgshCQEgpCQUkoCAEFISAkFYSAslAQEgpCQUkoCAFlISAkFYSAklAQAopCQEkoCAFloSAlFISCklAQAgpCQEgoCAEloSAkFISCklAQAopCQUoqCAEloSAEFISAklAQAspCQUooCAEloSAEFIWAklAQAkpCQQgoCAEloSAEFIWClFQQAEpCQQgoCAEloSAEFISCEFQQAEpCUQgoCAEloSAAlISCElAQAkpCUQAoCAUlqSAAlISiElAQAkpCUQAoCAUlqCAAlKSiAlAQCgpCQQAoSEUFqCAEFISCAFAQCgpQQQAoSEUFoCAEFISCAFAQigpQQQAoSEUFoCAQFICCAFQQigpAQQAoCAUBoCAQFaCCAFCQigpAQQAoAAUBoCAUFaCCAFCQCgpAQSAqAAUBoCAUFYCCAFCACgJAQSAqQAUBoCAUFYCCQFQACgJAQSgqQAUBoAAVFICCQFQACgJAQSgqAAWBqAAVBICCUFQACgJAASgoAAWBqAAVBICCUFSACgJRASooAAWBqAAVBKACVFQAigJRASoIAAWhqAAUBKICUFQACgJRASoKQAWgqAAUBaICVFAACkJRASoIRAWgoAAUBKICVBAACkBRASoIRAWgoAAUBKICVBCACkBRASgIRAWoqAAUgKICVBCICkBBASgIRAWooAAUgKICUBCIikBBASgIRQWoqBAUgIICUBCIikBRASgARQWoqBAVgIICUBCIilBRASgABQWoqBAVgaIAUACKClBBISoCBUWoIBAVgaICUACKClBBISoABUWggBAVoIJCUAAKilBBISpARUWoABQVoIJCVAAKilABISoCRUWgiBQUoYJCUACOikARISpCBcWgiBQUoQJCUAQKikARIShCBcWggBQUgQJCUACKikEBKShCBcWgABQVgQJCUISKikEBKShCBYSgABQUgQJCUIQKikEBKSgCBYSgABQUgwJSUIQKiEEBKSgCBYSgABQUgwJSUAQKCEEBKSgCBYSgABUQgwJSVAQKCEEBOCgGBeSgABQQgwJSUAQKCEEBKCgGBaSgCBUQgyJSUAwKCEEBKCAGBaSgCBUQgwJwUAwKSEEBKiAGBaSgCBUQggJQUIwKSEERKiAGBaSgCBUQggJQQAwKSEERKiAEBaCgGBWQgiJwRIwKSEERKCAEBaCAEBWQgiJQQAwKQEERKCBERaCAEBSQoiJQQIgKQEEhKCAFBaCIGBWQoiJQQIgKQAEhKCAFBaCAGBSAggJQQAoKQAEhKCAFBaCAGBSAokJQQIoKwAEhKAAFBaCAEBSAAkJQQIoKwAExKAAFBaCAFBSAAkJQAAoKQAExKAAFhaCAFBSAAkJQAAoKQAEhKAAFhOAAFBSAAkJQAAoKQAEpKAAFhKAAFBSBAkJQAAoKQQEoKAAFhKAAFBSAIkJQAAoIQQEoKAAFhKAAFBSAAlJQAAoIQQEoKAIFhKAAFBCCIlBQAAoIQQEoKABFpKAAFBCColBQBAoIQQEoKABFoKAAFBCCIlBQBIpIQQEoIABFoKAAFBCCAlBQAIpAQQEoIARFoaAIFJGCAlBQAIpCQQEoIARFoKAIFIGCAlBACIpCQREoIAQFoKAAFIGCAlBECIpCQREoIgUFoKgAFIWCAlBACApAQREoAgUFoIgAFIWCIlBECgpAUREoCgUFoIgQFIGCIlBECgpAEQEoCgUFoIgQFICCIlAUCgpAEQEoAgVFoKgUFIAiAlAUCgpAEQEoAgVFoCgUFIAiAlA06/9AUQkoAkVEoCgUFIAiAlAEiopAUSkoAkUEoCgUFIEiAlAEiohAUSgoAEUEoAgUFYGiElAEioxAUSgoAkUEoAgUEYGiEFAEighAUSgoAkUFoAgUEYGiUFAEighAESgiAkUhoAgUEYGiUFAEighAESgiAkUhoAgUEYAiUEQEigpAESgiAkWhoAgUEYAiUEQEikJAESgiAkWhiAgUEYAiUEQEikJAESgiAkWgiAgUBYAiUEQEikIRESgiAkWgiAgUhaAiUEQEikARESgqAEWgiAgchaIiUEQEikARESgKQEWgiAgUgSIiUESEikARESgKQUWgiAgUgSIiUBSAikARESgKRUSgiAgVgSIiUBSAikARETgCRUSgKAgVgSIiUBSCikARESoCRUSgKAgVgSIiUASKiEBRECoCRUSgKAAVgSIgVASKiEBRECoCRUSgKBQVgSIgVASKiEBRECoCRUCgCBQRgaIgVASKgEBRACoCRUCoCBQRgaIgVASKgEARKCICRUCoCBQBgaIgVASKgFARKCICRUGoCBQBgSJgRASKgFARKAICRUGoCBQBgSJQRASKgFARKAICRUCICBQBoSJQBASKgFARKAICReCICBQBoSJQBASKgBARKAICRaCICBQBoSJQBASKgBERKAJCRaAICBQBoSJQBASKwBERKAJCRaAICBQBISJQBISKQBEQKAJCRaAICBQBIyJQBISKQBEQKAJCRKAICBSBIiJQBISKQBEQKAJGRKAICBWBIiBQBISIQBEQKAJGRKAICBWBIiBQBISIQBEQKAJEQKAICBGBIiBQBIyIQBEQKgJFQKAICBGBIiBQBIyAQBEQKgJFQKAIGBGBIiBQBIiAQBEQIgJFQKAIGAGBIiBUBIqAQBEQIgJFQKAIEAGBIiBEBIqAQBEwAgJFQKAIEAGBIiBEBIqAQBEgAgJFQIgIFAGBImBEBIqAQBEgAgIFQIgIFAGBImAEBIqAABEgAgIFQAgIFAGBAkAEBAqAEBEoAgIFwAgIFAABIkAEBAqAEBEoAAIFgAgIFAABIlAEBAqAERAoAAIEgAgIFAAhIlAABAgAERAoAAIEgAgIFAAhIFAABAgAARAgAEJEgAAIEAAiIFAABAgAARAgAEIAoAAIAAACIEAABAAAARAgAAYAgAAIAAACIUAABAAAARAgAARAgAAIAAACIEAADIAAARAAAARAgAAIAAACIEAACAAAARAAAARCgAAIAAACIEAACIAAARAAAARAgAAQAAACIEAACIAAARAAAARAgAAQAAACIAAACIAAATAAAARAgAAQAAECIAAACIQAASAAAARAAAAQAAECQAAACIQAASAAAAQAAAAQCAACQAAACAQAACAAAAQAAAAQCAAAQAAACAAAACAQAACAAAAQAAAAQAAACAAAACAQAACAAAAQAAAAQAAAAAAAACAQAACAAAAQAAAAQAAAAAABACAAAACAAAAAAAAAQCAAAAABACAAAACAQAAAAAIAQAAAAACBAAAAAgCAAAAAAAIAAAAEAACBAAAABACAAAAAAAIBAAAEAAABAAAAAACAAAAAAAIBAAAEAAABAAAABAIAAAgAAAIAAAAAAAABAAAABAIAAAAAAAIAAAAIBAAAAAAABAAAAAAAAAIAAAAIBAAAAAAABAAAABAIAAIAAAAIAAAAABAABAAAABAIAAAAAAAIAAAAIBAAAAAAABAAAAAAIAAIAAAAIBAAAAAAABAAAABAIAAAAAAAIAAAAAAAABAAAABAIAAAAAAAIAAAAAAAABAAAABAAAAAAAAAIAAAAIAAABAAAABAAAAAAAAAIAAAAIAAAAAAAABAAAAAAAEAIAAAAIAAAAAAAABAAAAAAAEAAAAAAIAAAAAAAgBAAAAAAAEAAAAAAIAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAEAAAAEAAAAAAAAAgAAAAAAAAAAIAAEAAAAAAAAAgAAAAAAAAAAIAAEAAAAAAAAAgAAAAgAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAEAAAAAAAAAAAAQAAAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAEAAAACAAAACAAAQAAAAAQAAAAAAAACAAAACAAAAAAgAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAEAAAAAAAAAAAACAgAAAAAAAAEAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA","s":"AaAaaaaaaaaAaaaaaaeaaAaEaaaEaaaeAAaaaeaaaaaAaaaaaaAaaaaaaaaEaaaaaAaaAaaaAaaAaaaaaaaaAaaaaeaaaaaaaeAaeAaaaeaaaEAaaaaeAaeaEaAeaeEaeaaaaeaeeAeaeaAeEAaaaeaeaaeAaEaeaeaaaeaAaeeaEaaeEaaeaeaeaeaaeaeaaeaEAeAEaaEeaaeaEaeeaaeEaeaaeaeAeaeaeaeaeeaeaAaeAeeaeeaaeaEeaeeaaEeaeeEeeeeeeEeeeeeEEeeEeeeEEEeeeeEeeEeeeEeeeeeeeEeeeeeEeeEeeeeeeEeeeeeeEeeeeeEeaaeeeeaeeaAeaaeeaeeaaeaeeaaeeEAeEaeaaeeaeEEaeaeeaaEaaeaeAaEeaAeaaeeaeaeeAeaeAeaeaaeaeaeeaaeeeeaaeaaeEaeaaeaeaeaEaaeEaEeaEaaeaeaeEaEaeaeaaEeAeaaeaeaeaeeeeeeeeeeeeaEeEeeEeEaeeeEaeeEeeeEeeaeeEeeeeeeeEeaeeeeeeeaEeeEeEeEEeeeaeeeeeeAeEeeaEeeeeeEaeEeeEeeeeaeeaeeeeeeeaeeEeaeeeeEeeaeeeeeEeEeeeaeeEeeeaeeeeeeeeeaEaeeeeeeaeeeeaeeeeeeeAeeeeeeeeeaeaeeeeeeeaeeeeeeeeaeaEeeEeeeeeeEaeeeeeeaeeeeeeeeeaeAeEeeeeeeeeeaeeeeeaeaeeEeeeeEeeaeaeeeeeEEaEeEEeEEeaeaeeeeeeeaeEeeaEeeeeeaeEeeeeeeeAeaeeeeeeAeeeeeeeeeaeaeeeeeeEaEeeeaeeEEEeeaeeeeEeeeEaEaeeeeeeeaeeeeaeaEeeaaeaeaaeaeaeaeEeaeeaeaeaeaeeaaeaeeeaeeeaaeaeaaeaeeaEAEeaeaaeEaeaeeaaeaEaaeaeeaeaeaeeaaeeaeAEaeaeeeaAeeaeaeeaAeaeaAeaeEAeaeeeaaeeaeaeaeaEeaaeaeeeaEAeeaaeaeaeaeeaeaeeeaaeeaeaeEaaeaeaaEaeeaeaeeeaEeAeaeaeaAeeaeaaeeaeeeaaEeAeaeeaeaeeeaaeeaEaeeaaeeAeaeeEAeeEaeeaEaeeaeaaeeAEaaEeAeeeAaeAeaeAeeaeaeaeeaAeeaeaeaeaaeeaeAaeeaeeeaeEaeaeeaeaeEaeaaeaeeeaaeeaeaeeeaeaEeaeeaeaeaeaaeAeaeaaeeaeeeaaeeaeaeeaeaEeeaaeeaeaeeaaeaeaeaeEeaeeeaeeaeaEaeAaeaeaeaaeEaeEeaaeeaeaEeeaeeeAaEaeaeAEaaeaEaeaeeeaeeeaeeaeaeAeaaeeaeaaeaeeeaAeaeaEaeeeaeeeaeAeaeaeaaeaeaeaaeeaEeeaaeeAeaeeaeeeaaeaEeeAaeaeAeaeeeaeeeaeaeaeeaaeeeAAEeaeeeaaeaEaeAeeaeeEaeaeAeeaaeaeaeaeeeAeeeaaEaeaeaeEaeeeaaeeeeeaaeaeaeaeEaeeeaeaeaeeaAeeEaeeeeEAaeAeaeaeeaeeeaeeEeaaEaeaeaeeaeEeaAEeaEeaaEeeaaeEeeeaaeaeaeaEeAEeeaAeeaeeaaeAEaeaeeeeeaaeeeaeeaeEeaaeeeeeaaaeeaeeeeeaaeEaeeAaaeeaaeeeeeaaaeaeaeeaeeeAEeeaeeaaeeaeeeeeaeAeaeeaeeaAeeeeaaaeAEaeeeeeaaeeaeeaaaeeaeeaeeeaaaeeaeeaeeaeeeAeeaaeeaeEeeeaaeeaeeaeeAaeEeeaAAEaeaeeeeeaeaeeaeEaaeeaeeaeeEAaeaeAeEaeeaeEeaeeaaeaeaEeeeeaeaeeaeeaEeaaeAeeeaaaeeaeeaEeaaeaeeaeeAaaeeAeeaeeeaAeeaeeaeeaaeeaeeaaaeeaeeeeeAEaeEaeeaaeeaeeaeaEeaaaeEaeeaeEaAeeeaEeaaeAEaeeEeeaeaeeaEeaeeaaeeaeeaaaeeaeeeeaaeAeeAeeaAaeeaeeaeaeeaaEeaeeAeeAaeeaeeaaAEeaeEeEaeaeeaeeaeAEaEEeaeeaaeeaeeeeaaeaeeaeeaaaeeaeeaeAeeaeaeeaeeeeaaaeaeaeEaaeeAeeaeeaeaeeaeeaaaeeAeEeaeaeeaaeeaeeEeaaEaEaeaeeaaaeeaeeaEeaeaeeaeeAeeaeAeeAeeaaeeaEeaeeaeeaeeaeEaaaeeaeeAeaeeaaAeeAeeeeeaeaeaEaeeaaaeEaeeaeeAaeaEEaeeaaEeaeeeaEeaAaeeaeEeAeaaAeaeAeeaaaeeaeeaeaeeaaeaeeaeeaeeaeaeeaeeAaAeeaeeeaeeaaeaeeaeeAaaeEaeeeaeeaaaedaeeEeeaeaeAeaEeaAaEeaeeaEAeeaaeaedaeeAaeeaeaeeaeeaaaeeaeaeeaeeaAaeeaeeaaaeeaEEaeaeeaaaedaeeAaeeeaeaEaeaeEaaaeeAeeAeaeEaaEaedaEeaaaeeaeaeaeAeeaaaedaeAeEeAeaeaeaeeaaaeeaeeaeaeeaAeAedAeeaaeeaEaeEaeeaaaeeaeeeaeeaaaeeaeAEaAeeaeAeaeaeEAaaEDaeeaeeEaeaeeaeeaaaeeaeeaeaeeaaeaedaeeaaeeaeaeeaeeaaAedaEeeaeeaaaeeaeeAaaeeaeeaeaEeaaaedaeeaeaeeaeAeeaeeaaaeEaeEaeaeeaaaEdaeeaaeeaeaeAeaeeaaaedaeeaaeeaeaeeaeeaaaeeaeeaEaeeaaaedaeeaaeeAeEeaEeaaaedaeeAeaeeaAaeEAeeaAaeeaEeeaeeaaaedaeEaeAeeaeeeaeEaaaeeAeeeaeeAaedaeeaaeEaeaeEaeeaaaedaeeaaeeaeeeaeeaaaEeaeeeaeeaaedAEeAEaEeaeeeaeeaAaedaeeaeAEeaaAedaeeaaeeaeeeAeeAaAeDaeeaaeeaeeeaeeAaaedaeeeaeeaaedaeeaaeeaeaeeaeeaaaEdaEeaeaeEaeaEdaEeaaeeaeaeeaeEaaaedaeeaaeeaeeeaeeaaaedaeeaeaeeaaedaeeaaeeaeaEeaeeaaedaeeaaeeaEeDaeeaAedaeaeaeaeeaAaEdaeEaAeeaeaeeaeeaaedaedaeaeeaaedAeeAaeeaeaeAeaEeaaaedaeeaeaeeaeedaeeaaeDaeeaEaeeaaedaeeaaeeaaAeDaeeaaaedAedaAeeAaedaeeaaedAEeaeaeeAaaeDaEeaaeEaaaedAEeaAaeeaeDAeaeeaaedaeeaaeeaaedaeeaaaedaedaaeeaaedaeeaaeeaeAeaeAeEaaaedaeeaaEeAaedaeeaaaedaedaaEeaaedaeEaaeeaeeeaeeaaaedadAEaeeaaedaeeaaeeaedaeaeeaaAedaeeaaeeaaedaeEaaaedadaaeeaaedaeeaaEeadaeaeaaaedaeeaaeeaaedaeeaaaedaEdaaeeaaEdaeeaaeEaeeeaeaaaedadaaeeaaAeDaeeaEaedadaeaeaeaedaeeaaeeaaEdaeeAaaEdadaAeEaaaedAEeaaeeadEaeaaaedaeEaaaeaAedaeeaaeDaedaaeeaaedaeeAaeeaeeeAeaAAedAdaaeeAaedaeeaaedADaeeAeedaedaaadaaeeaEeaaedaedaaeeaAaedaeeaeAedadeaeaaaedaedacaaeaaedaeeaedadAaeeaeaedaedaaAdaadeaeaaaedadaaeeaaedaeeaaedadaeeaaedaedaAaEaaeeaeeaaedadaaEeaeedaedaedadeaeaaedadaCaaeaaedaeEaaEdadaAeEaeAedaEdacaadaeeEaeEaedaDaaeeaeeDaedaaadadaeaaeDadAcaaeaeeadAeeAaedadaaeeaeedapdaadadaeaeaedadcaaeaeeAdaeeaaadadaaeaAEdaDcaadaeeAaeeaedadaaeeaeEdapdaadAdaaeaedAdcaaeaEeabaPdaaadAdaaeeaaedadaadadaadAedadaAedaeedapdaadaDaaeaedadaadaeEaaedaaAedadAaadAeedadAaaDadaAdaedadaaDaeeabapdaadadaaeaaedadaadAadaaedaaaedaadaaAdaeedAPdaadadAaDaedadaadaeeaapdaaAdaadaadaeeDadaadaAdaaadaaEdaadcaadaheBapdaadadaadAadadaAdaadaAaDaaaDaadaDaHebaadaAAdaadaadaaaDaadaadAhdaaqdadaadaadaaadaaDaadadAaadaaadAadcaadahdbaaDaadaadaadaaadaadaadadaaadaadaAdaadahebaadaaadaadaaAdAAaaADAcAadadAaadadaadaAdaeAAdAadaaDaaadaaaadaadahdbaadaaDaadaadaedaadaadadaaadadAadadahEbaadaadaadaafdaeaadCaAdaDaAAdadaAdaadaeaadaaDaHdaaQdAaaaDAaadAhdbaadaadaadaadaaeaadaadadaafdAdaadaadaeaadaAdaadaAfDaaaadcaadahdBaadadaadaadaeaadaadadaafdaaadadaebaaDaadAadaafdaaeAadaadaHdaaadadaadaaDAeaadaadadaafdAaaadcaaDahebaadadaaDaadaeaadafdadAafDadaadadaeaadaadaadAafdedaAdcafdadbaadadaadAAdafaADafdAdaafdfdaadcadafaadadaadaafdAFdaadafdadbAfdadAAdCadaeaadfafDaHdaafdafDadCaFdAhfbaFdfaDaadafdafafdfaFdaDafdfdaadcafdafAfdfafdadafDafaadFAfdadbafdadadcafdafafdfAfdadafdFdaDfcafdaFbafDfAdadafdafafdfafdadafdfdadfcaFdafafdFafdadafdfAdfcafdafBafdFadadafdafAfdfafdadaFdfdadfcAfdafafdffdaDcAFdfaFdfafdafbafdfdaDfcafdafafdfafdadfafdfadfafDafbafdffdAdfCafdafafDfafDaiafdfdAHdfCafdafafdffdadFcafdfadfaFdaiaFdfdadfcafdAfafdfaFdaifcAfdfdadfafdAfafdffDadfcafdfafdfafdAIafdfDadFafdafafdffdAdfafdFDadfafdaiAfdfFdadfafdFafdfAfdaiFcafDfdadfafdafaFdFfdadfcafDfAfdfafdaiafdfdadfafDfafdffdadfcafdfdadfAfdaiafdffdadfafdfafdfafdaifafdfdadfaFdfAfDffdaDfCafdfAdaGdfafdaiafDffdadfafdfaFdffdaifcaFdFfdADfafdaffafdffdadfAFdfafdFafdaifafdffdadfAfdfafdffdadfafdffdadfafdAFFafdffDAdfafdfafDfFdaIfCAfdffdadFafdffafdffdadfafdFdafdfafdafiFaFdFfdaDfafdfafdffdAdfcafDffDadfafdaffafdfFdadFafdfafdffdafifafdffdadfafdfafdffDafdfafdffdagdfaFDfifafdffdafdfafDfafdffdafifafdffdaFdfafdffafdFfdaFdfafdffdAfdffdfifafDffdafdfafdfAfdffdafifafdFfdafDfAfdafiAfdffdafdfAfdffafdffdafifafdfFdafdfafdfFafdffdafifFdffdafdFafdfifafdffdAfdffdFfaFdFfdafIFAfdffdAfdffdfiaFdffdafIfdfFdafdffdFiffdffDafDFfdffafdffdafifafdffdadfafdfiFafdffdafifdffafDfFdafifFdffdafdfFdfiafDffdafifadffdaFdfafdafIffdFfdafiffdffafdffdAfiffdffdafdffdfiffifFdafifdffafdffDfiffdffdafiffdfiafdffdafiffdFfDafDfafdfiffiffdafifdffAfdffdfiffdfFdadffDFiffiffdafifdffafdfafdAfiffiffdaFiffdfIafdffdFiffDffAdaiffdfifFiffdAfiFDffafsFfdfiffoffDafIffdfiffiFfDafIfFdffafifaFdaFiffiffdafifdfiafSffdfiFfdffdaiffdfIffIffdaFiffdfFafsfAdafifFOffdAfiFdfifafiffdfiffdffdaiFfdfiffiFfDafifdfiaFifFdafiffoffdafifdfiFfifFdafiffdffAJfadfIffoffdafifdfifafiffdfiffdfFdaifdfiffiffdafiffdFfafjfafdfiffoffdafifDfifafiffdfiffdffaifDfiFfofFdafifdfifAfifdAFiffdffDafifdfifFiffdAfiffdffajfadfiffofdaFifdfifafifdfiffdffafifdFiffOfdafIffdfFafjFDfifFdFdAfifdfiffifdfiFfdffajfFdfiffofdafiFfdfiFaFjfdafiafDfafIFdfiffifdfiffDffajfdfiffofdafifdFIffifdfIaFdFFAFiffdfiffoFdafifFdfifaJfdfiffofafiffdfiffofDfiafdfidajffdfIffofdafiffdfifAfifdFiafdfafiffdfiffofdfiafdFifajffdfiFfoaafifFAfiffiFdAfiafdaDafifafDfiffofDfiffdfifajffdfiafoaafiffdfiffofdFiafdafajfAfdfiffOaAfiffafifafjfdfiAfdaafifFdfiffoffIAfaaiFajfaFdfiffoaafifAfafiFFofdfiafdafafIFfdFiffoaFiafafifafafdfiafOAAfiffafiffoafiafMaifaffdfiffoaafiAfaffafOfAfiafdaafffafiFFoafiafaaIfAFfdFifFoaafiffafiffoafiaafdafaffffiffoaAfiafaafaffafiafoaaFfffIffoafiaAFmAfaffDfIFfoaafIafAaiffoaafiaafmaaffffiffOafiafmafafffiffoaafiafaaiffoAafiAafmaFaffffiffoAAfiafmAfaafIaAflaafafaiffoafIafmafafdfiffOaafiaFaaifafafiaafMafaffFFiffoafiAfmaFaafiaflaAAafafaiFFoaFiaafmafaFffdfiffoaafafaafAafiaaFlaaafafaiffoafiafMafaAFifaflaaafafaifafafiaafmafafafDfIffoafafmafaafiaaflaaAfAfaifafoafiafmAfafafifaFlaaFafaaifaAAfiaaflaaafafaifafoafaflaAfaafIFaflafafaifaafiAflaFAAfafifafoAfafmafaafiaaflAFaaifAfoafaflafarafifAfLafafMAIfaafIaAfLafafaAiFafoafaFlafAafiaaflafaaaifaOaFiaflafrafifafoafafmaFaafiaaflaafaaIfafoafafLafRafifaflafamaifaafaFlaaafAfifafafaflafaAFiaaflaafaaaifoAfaflaarafIfaFoafaAmafaafaaflaaafafiffafaaflAarafiAaflafamaiaafaaflaArafiaafAfAalafafaaflAafaafiaFafaalaarafiaafLafaaMAaafaAfLaaarafiafaFaalaarafiaaflafAnaiAafAalaarafiafafaamaarafaaFlaaAfaAFiafafaanaaraFiaAfoaFanaaraFaalaarAfiafafaanaarafialafaafiaAfaanaarafIAFafaanaarafalaaaRaafiafafaanaARAfialAfanfaRafalaarafiaafAanaarIafaafaafIaafaAnaarafiaOafaFnaArafaAArafiaaFaaNAaarafialaafaAaaaafaaaraFiaaAaaAnaaraFaaraafiaafaanaarafiaoafaaAaaAfAaArafiaAaaaanaarafaaaraaaaaafaanaarafiaafaanaarafaaaArafAiaaafAnaAArafiAAAaArAaaaraAfaAaarafiaaaaaaaaaarafaaaaraaaaaafaaaaarAfiaaLaaaaaaAaaARafaaaarafiAaaAAaAaarafKaaaaRaaaaraaaaaaaaraaAiaaaaaaaaaarAFaaaarafaaAaaaaaaRaAaaalaAraAAAaraaaaaaaraaaIaaaaaaaaaaaraakaaaaraaaaarAaaaaaraaaAlaaaAaaaaraaaAaAArAAaaaraaaaaAaaraaaalaaraaaaraAaaaaAraaaaraaaaaaAAraaakaAaaraaaaaraaaaAarAaAraaRaaaaraaaaaaaRaaAAaraAaaaaaraaaKaaLaaraaaaraaAaaaraaaaraaaaAaaaraaakaaaaraaaaraaaAaaaRaaAaaAaaaaAaraaaaaaraaaaRaaaaaaaraaAkaaaaAraaaraaaaaaraaaaaaaaAaaraaaAlaaraaArAaaaaaaraaaaaaaaaaaRaaaaaaarAaaaraaaaaaraaaaaaaaaraaaraAaaAaaaraaaAaaaaaaarAaaaaaaarAaaraaaAaaAaraaaaaaaaaarAaaaaaaaAraaaaaAaaAraAaaAAaRaAaaaaaAaaaRaAAAaaaAaraaaaaaaaraaaaaaaaaaaaaaaaaaAaaaaaaaaaaraaaAaAaaAaAAAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaAAaaaaaaaaaaaaaaaaaaAAAAaAAAaaAAaaAAaaaaaaaAaaaaaaaaaAaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaAAaAaAaaAaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaaaaaaaAaaaaaAaaaAaaaaaaaAaaaaAAaaaaaaaaaaAaaaAaaaAaaaaaaaaaaaaAaaaaaaaaaaaAaaAaAaAAAAAaaAAaAaaaaaaaaaaaaaaaAAaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaAaaAaaaAaaaAaaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaAaaaaaaaaaaaAaaaAaaaaaaaAaAAaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaAaaaaaaaAaaaaaaaAaaaaaaaAaaaaAaAaAaaaAaaaaaAAAaaaAaaaaaAaaaaaaaaaaaaaaaaAaAaaaaAaaaaaaaaaaAaaaaaaaaaaaaaaAaaAAaaaaaaaaaaaaaaaaaaaaaaAaaaaaaaaAaAaaaaaaaAaaaaaaaaaaaAaaAaaaaaaaaaaaaaaaAaaaaaaaaAaaaaaAaaaaaaAaaaaaaaaaAaAAAaaAaAaaaaaaaaaaaaaaaaaaaaAaaaaaAaaaaaaaaaaaaaAAaaaaaaaaaaaaaaAaaaaaaaaaaaaaaAaaaaaaaAaaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaAaaaaaaAaaAaaaaAAAaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaaaaAaaaaaAaaaaAaaaaaaaaAaaAaAaaAaaaaAaaaaaaaaAAaaaaaaaaaaaaaaaaaaAAaaaaaaAAaaaaaaaAaaaaaaaaaaAaaaaaaaaaAaaaaAaaAaaAaaaaAaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaAaaaaaAaAaaaaaAaaaAAaaaaAaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaAaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaAAaAaAaaaaaAaAaaaaaaaaaaaaaaaaaaaaaaaaaAaaAAaaAaaaaaAaaaaaaAaaaaAaAaaaaaaaaaaaaaaaAaaaaaAaAaaaaaaaaaaaaaAaaaaaaaAaaaaaaaaaaAaaaaaaaaAaaaaaaaaaaaaAaaaAaaaaaaaaaaAaaaaaaaaAaAaaAAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaAAaAAaaaaaaaaAAAaaaAaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaAAaaaaAaaaaaaaaaaaAAaaAaaaAAaaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaAaaaaAaaaaaaaaAaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaAaaaAaaaaaaaaaAaaaaaaaAaAaaaaaaaaaaaAaAaaaaaaAaaaAaaAaAaaaaAaaaaaaaAaAaaaAaaaaaaaaaaaaaaaaaaAaaAaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaAaaaaaaaaaaAaaaaaaAaaaaaaaaaaaaaaAaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaaaAAaaaaAAaaAAaAaAaAAAaaaAaaaAaaaAaaaAaaaaaaaAaaaaaaaaaAaaaaaAaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaaaaaaAaaaaaaAAaaaAaaAAaaaAaaaaaaaaAAaaAaaaaaaaaaaaaaaAaaaaaaaaaaaaAaaaaaaaaaaaaaaAaaAaaaaaaAaaaaAaAaaAaaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaaAaaaaaaaaaaaAaAAaaaaaaaaaaaaaAaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaaaaaaAaaAaaAaaaaaaaaaaaaAaaaaaaaaaaAaaaaaaaaaaaAAaaAaaaaaaaaaaaaaaaaAaAaaAAaAAaaaAaaaAAaaAaaaaaaaaaaaaaAaaaaaaaaaaaaAaaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaAaaaaaaAAaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaaaaAAaaaAaaaaaaaaAAaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaAAAaaAaAaaaaaaAaaaaaAaaaaaAaaaaAaaaAAaaaaaaaaaAaaaaaAaaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaAaaaaaaaaAaaaAaaAaaaaaaaAaAaaAaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaAAaaAaaaaaAaaaaaaaaAaaaaaaaaaAaaAaaAaaaaaaaaaaaAaaaaaaaaaaaaaaaaaAaAaaaaAaaaaAaAaaaaaaaaaAaaaaaaaaaaaAaaaaaAaaaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaaaaAAAaaAaaaaaAaaAaaaaaaaaaaaaaaAaAaaAaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaAaaaaaaaaaaaAaaaaaaAaaaaAAaaaaaaaaaaaaaaAaaaaaaAaaaaaAaaaaaaaaaaAAaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaaAaaaaaAaaaaaAaaaaaaaAAaAaAaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaAaaAaaaaaaaAaaaaAaAaaaaAaaaaaAAaaaaaaaaAaaAaaAaaaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaAaaaaaaaaaAaaaaaaaaAaaaaaAaaaaaaaaaaaaaaAaaaAaaaaaaaaaaaaaAaaAAaaaaaAaaaaaaaaaaaaAaaaaaaaaaAaaAaaaAaaaaaaaaaaaaaaaAaAaaaAaaaaAaaaaaAaaaaaaaaaaaAaaaaaaaaaaaaaaaaaAaaaaaaAaAaaaaAAaaaaaaAaaaaaaaAaaaaaaaaaaaaaaaaaAaaaAaaaaaAaaaaaAaaaAaAaaaaaaaaaaaaaaAaaaaAaaaaaaaaaaaaaaaaAaaaaaaaaAaAaaAaaaaAaaaAaAaaaaaaaaAaaaaaaAaaaaAaaaAaaaaaaaaaaaaAaaaaaAaAaAaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaAaaaaAaaaaaaaaAaaAaaaaaaaaaaAaaaaaAaaAAaaaaaaaaAaAaaAAaAaaAAaaAaAAaAAaa","c":"7++77+7+7+77+7+77+(77+7(+77(77+(7i7+7(+7+777+77+77+77+777+7(i77+77+777+7i77777i77+77777+7(+7777+7(77(+7+7(777(7+7+7(+7(7(+7(7((7(+7+7(7((+(7(+7((77+7(7(77(+7(7(7(777(++7((7(+7((+7(7(+(7(+7(7(+7(+(7(+(+7((+7(7(+((+7((7(+7(+(7(+(7(+(7((+(++7(+((7((+7(+((7((+7((7((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((+7((((7((+7(+i((7((+*(+((+7(((7((+(+i((7(((*(7((+7(+i(*(+7((+*(+7((7(i((*(7(+(7(+}(*(7((+*((((+7(+i((*(+7(+(+(*(+i((+((7(+i(+(*((7(+(7(+i((*(+7(+(+(*((((((((((((*((((((((*((((*(((((((((*((((((((((((*(((((((*((((((((((((*((((((*((((*(((((((*(((((((((d((*(((((((*((((*(((((((*(((((((((((*((((((*(((((((((d(*((((((*((((*(((((((*(((((((((d(*(((((((*((((((((d(*(((((((((((*((((((*(((((((((d(*(((((((((((*(((((d(*((((((((((d(*(((((((*((((((((d(*(((((((*((((*((((((*(((((((((d(*((((((*(((((((((d(*(((((((*((((*(((((((*(((((((((d(*(((((((*((((*(+(((+d(+(*ŵ(+(7(+(((+((*(+(7(+((*ŵ(+(((+(((+d(+(*ŵ(+((7(+((*(+}((*(+((+i(+(*ŵ(+((7(+(+((+d((*(+(7(+(((+}((*(+((+d(+(*ŵ(+((7(+(((+}((*(+(7(+((*ŵ(+(((+(+((+d(+(*(+((7(+(((+}((*(+((+d(+(*ŵ(+((7(+(((+((*(+(7(+i((*(+}((+(((+d((*(+((7(+(((+}((*(+((+d((*(+(((+(((+((*(+((7(+i((*(+}((*(((+d(+(*(+((7(+(+((+}((*(+(7(+i((*(+}((+(((+((*(+((7(+((*(+}(*(((+d((*(+(((+(+((+((*(+(7(+i(+(*(+}((*(((+d((*(+((7(+(((+}((*(+((+i(+(*(+(((+(((+((*(+(7(+i(+(*(+}((*(((+d((*(+(((+(((+}(*(+(7(+i(+(*(+(((+(((+((*(+(7(+i((*(+}(*(((+d(+(*(+(((+(((+(*(+(7(+i(+(*(+}((*(((+d((*(+((+(((+}(*(((+i(+(*(+(((+(((+(*(+((+i(((+}((*(((+d(+(*(+((+(((+(*(+((+i(+(*(+(((+(((+d(+(*(+((+(((+}(((((+i(+(*(+((+(((+(*(+((+i(((+(((((+d(+(*(+((+(((+((((+i(+(*(+((*(((+d((+((+i(((+ſ(((((+d(+(*(+((+(((++((+((+i(+(*(+(((((+d(((+((+(((+ſ(((((+i+((+(((((++((+((+i+((+ſ(((((+d+(*(+((*(((+(((+((++((+(((((+(*(+((+((+ſ((((+d+(*(+(((((++((+((+i+((+((x(((+d+((+((*((+(((+((++((+(((((++((+((+((+ſ((((+d+(*(+(((((+(+((+((++((+((x(((++(*(+((*((+(((+((++(*(+(((((+(+((+((+((+Ƃ(x(((+d+((+((*((+Ƃ(+((+((+Ŵ+((+((x(((++((+((*((+Ƃ((+((+d+((+(((((+(+((+((+Ŵ((+((x(+((+d+((+((*((+Ƃ(((+((++(*(+(((((+(+((+((*((+Ƃ((+((+d+((+((((+Ɓ(+((+((+Ŵ+((+((x(+((++((+((*((+Ɓ((+((+Ŵ+((+((((+(+((+((+(*(+|((+((++((+((((+Ɓ(+((+((+Ŵ+((+|(x(+((+(+0(+((((+Ɓ+(x(+((++((+((+((+(+((+((+Ŵ+((+|((x(+((++0(+((((+Ɓ(+(ƀ(+((+Ŵ+((+((+((+(+((+((+((+|+((+((++0(+((+((+((+((+((+h+((+|(x(+((+o+0(+(((((+|+(x(+((+h+0(+((+((+o(+0(+((++((+|((+((+o+0(+(((*(+o+0ƀ(+((+h+0(+|(x(+((+o(+0(+((+((+|+((+((+h+0(+(((+((+o(+0(+((+h+0(+|((+((+o+0)+(((((+|+0ƀ(+((+h+0(+|(x(+((+o(+0)+((h+((+|+((+((+o+0(+(*((+((+o+0(+((+h+0(+|(x(+((+o+0)+((+ƅ(((+|+0ƀ(+((+h+0(+((x(+((+o(+0)+((+h+0(+|+(x(+((+o+0)+(*(((+|+0ƀ(+((+h+0(+|(x(+((+o(+0)+((ƅ+((+|+((+((+h+0(+(((+((+o+0(+(*(h+0(+|+(x(+((+o+0)+((ƅ(((+V+0(+((+h+0(+V(x(+((+o(+0)+((h+((+V+((+(:+o+0)+(((+((+o+0(+((+h+0(+V(x(+0(+o+0)+((ƅ(+((+V+0(+(:+h+0(+V(x(+0(+o+0)+((h+((+V+(x(+(:+o+0)+((Ɠ+0(+V+0(+((+h+0(+V(x(+0(+o+0)+((h+((+V0(+(:+Ź+0)+V(](+0(+o+0(+((+h+0(+V0(+0(+o+0)+((Ɠ(+0(+V0(+((+Ź+0(+V((+0:+o0)+(:h+0(+V+0(+(:+Ź+0)+V(]+0(+V0(+((+h+0:+V0(+0:+o0)+(:h(+0(+V0(+(:+Ź+0)+V0](+0:+o+0)+(:h+0:+V0(+0:+Ź+0)+V:]+0(+V0(+(:+h+0)+V0(+0:+o0)+V:h+0:+V+0(+0:+Ź+0)+V(](+0:+V+0)+(:h+0:+V+0(+0:+Ƈ+0)+V:]+0:*V0(+(:+h+0)*V0](+0:*Ƈ0)*(:h+0:*V+0(+0:*ů0)*V:]+0:*V0)+(:h+0)*V+0](+0:*Ƈ+0)*V:]+0:*V+0(+0:ů+0)*V)](+0:*ŭ0)*(:h+0:*V+0](+0:*Ƈ+0)*V:](+0:*V0)*(:h+0)*V0](+0:*ŭ0)*(:h+0:*Ə+0)*0:*ů+0)*V)]+0:*z0)*(:h+0)*V0](+0:*ŭ+0)*V:]+0:*z+0)*(:*ů+0:*V)](+0:*ŭ0)*(:Ɖ+0:*Ə0)*0:*ŭ+0)*V)]+0:*z0)*(:ů+0:*V+0](+0:*ŭ+0)*(:Ɖ+0:*z0)*(:*ů+0)*V)]+0:*z0)*(:ů+0:*V0(*0:*ŭ+0)*)](+0:*z0)*(:ů+0:*V)](+0:*ŭ+0)*(:Ɖ+0:*Ə0)*(:*ƛ*0)*)]+0:*z0)*(:l+0:*)](*:*ŭ+0)*(:]+0:*z0)*(:*ƛ+0)*V)]+0:*z0)*(:l+0:*V0(*:*ź*0)*)]+0:*z+0)*(:l(+0)*)](*:*Ÿ+0)*(:l+0:*z0)*(:*ź*0)*)]+0:*z+0)*(:l+0:*)(*:*ź+0)*(:]+b:*z0)*(:ź+0)*V)]*0:*z0)*(:l+0:*V0(*:*ź*0)*)]+0:*z0)*(:l+0)*)*0:*Ÿ0)*()l+b)*z0(*(:**0)*V)]*0:*z+0)*(:l(*0)*)(*:*ƃ*0)*()]e+b:*z0)*(:*0)*)]*0:*Ÿ+0)*()l+b)*z)(*:*ź*0)*)]+0:*z0)*(:l*0)*)*0:*ƃ0)*()]+b:*z0(*(:**0)*)]*0:*Ÿ0)*()*0)*)(*:*ƃ0)*)]e+b:*z0)*(:l*0)*)]*0:*Ÿ+0)*()]e+b)*Ũ0(*(:*0)*)]*0:*Ũ0)*()l*b)*)*:*ƃ0)*)]e+b:*Ũ0Y)*(:l*0)*)]*0:*Ÿ0)*ű)*b)*)Y(*:*0)*)e+b:*Ũ0Y)*(:l*b)*)]*:*ƥ0)*)e*b)*Ũ0Y*(:*0)*)]*0:*Ÿŕ)*ű)*b)*)Y*:*0)*)e+b:*ŨŕYť*ű)l*b)*)Y*0:*ƪŕ)*)*b)*)Y*)*0)*)Y+0)*Ũŕ)*ű)*b)*)Y*:*ŕ)*)*^)*ŨŕY*()*l*0)*)Y*^)*Ɛŕ)*)]*b)*)Y*)*0)*)*b)*ŨŕYť*ű)*b)*)Y*:*Ƒŕ)*)*^)*L)Y*()*l*0)*L)Y*^)*Ɛŕ)*ű)*b)*)Y*)*ŕ)*)*^)*ŨŕŲ*ű)l*b)*L)Y*)*Ɛŕ)*)*b)*L)Y*ų)*l0)*L)e*^)*ŝŕť*ű)*b)*)Y*)*b)*)*^)*L)Y*ų)*lb)*L)*)*ŝŕť*L)l*^)*L)Y*)*lb)*L)*^)*ŝ)Ų*ƒ)b)*L)Y*)*Ƒb)*L)*^)*)Y*ų)*lb)*L)e*^)*ŝ)ť*L)*b)*L)Y*)*lb)*L)*^)*)Y*ų)*b)*L)*^)*ŝŕť*L)l*^)*L)Y*ų)*lb*L)Ye*^)*)Ų*L)b)*L)Y*)*ŕ*L)*^)*L)Y*ų)*b*L)*^)*ŝ)ť*L)*^)*L)Y*)*ŕ)*L)*^)*)Y*ų)b)*L)*)*ŝŕť*L)*^)*L)Y*8)*ş*L)e*^)*)Ų*L)^)*L)Y*)*ş*L)*^)*ŝ)Y*ƒ)*b*L)Y*^)*ŝ)ť*L)*^)*L)Y*)*lş*L)*^)*)Ų*8)b)*L)Y*)*ş*L)*^)*L)Y*8)*b*L)e*^)*ŝ)ť*L)^)*L)Y*)*ş*L)*^)*)Y*8)b*L)*)*şť*L)*^)*L)Y*8)*lş*L)*^)*ŝ)Ų*L)^)*L)Y*)*ş*L)*^)*)Y*8)lb*L)e*^)*ŝşŮ*L)^)*L)Y*)*ş*L)*8)*)Ų*8)^)*L)*)*ş*L)*^)*L)Y*8)ş)*L)e*8)*)Ů*L)^)*L)Y*)*R*L)*8)*)Y*8)R)*L)e*)*R*L)^)*L)Y*8)*R)*L)*8)*)Ů*a)^)*L)e*)*ş*L)1*8)*ŝ)Y*8)lR)*)e*8)*ŝIŮ*a)Š^)*L)*8)*R*Ř)1*8)*)*8)R)*L)e*8)*I*Ř)1*8)*)*8)*R*L)1*8)*)Ů*a)^)*)e*8)*R*Ř)1*8)*)*8)R)*)1e*8)*IŮ*a)Š^)*)*8)*R*Ř)1*8)*)*a)R)*)1e*8)*I*Ř)1*8)*)*8)R*)1e*8)*IŮ*a)Š^)*)*8)*R*Ř)1*8)*)*a)R)*)1e*8)*I*Ř)Š8)*)e*8)R*Ř)1*8)*IŮ*a)R)*)1e*8)*I*Ř)1*8)*)X*8)R*)1*8)*IŮ*a)ŠR)*)Xe*8)*R*Ř)1*8)*.*a)R)*ơ)1e*8)*I*Ř)18)*)Xe*8)R*)1*8)*.*a)R)*)1e*8)*R*Ř)1*8)*.Xe*8)R)*)1*8)*I*a)ŠR)*)Xe*8)R*Ř)1*8)*.*a)R)*)1*8)*I*Ř)18)*)X*8)R)*)1*8)*.*a)ŠR)*)X*8)I*Ř)1*8)*.Xe*a)R)*)1*8)*I*a)Š8)*)Xe*8)R*Ř)1*8)*.*a)R)*)1*8)I*a)18)*)Xe*8)R)*)1*8)*.*a)ŠR)*)X*8)I*Ř)1*8)*.X*a)R)*)1*8)I*a)18)*)Xe*8)RŲ)*Ƙ)1*8)*.*a)ŠR)*)X*8)I*Ŷ)18)*.Xe*a)9R)*)1*8)39I*a)ŠR)*)X*8)R*Ř)1*8)*.X*a)9R)*)1*8)I*a)18)*)X*a)9R)*)1*8)39I*a)ŠR)*)1*8)I*Ŷ)18)*.Xe*a)9R)*)1*8)9I*5)18)*)X*8)I)*Ŷ)1*8)39.X*a)9R)3)1*8)I*5)18)*)Xe*a)9R)*)1*8)39I*a)1R)*)1*8)I*Ŷ)18)39.X*a)9R)*)1*8)I*5)18)3E)X*a)9I)*Ƙ)1*8)9.X*a)9R)3E)1*8)I*5)18)3E.X*a)9R)*E)1*8)9I*5)18)3E)1*8)9I)*Ŷ)18)9.X*a)9R)3E)1*8)I*5)18)3E.X*a)9I)*E)1*8)39.*5)ŠR)3E)1*8)9I*Ŷ)18)3E.X*a)9R)3E)1*8)9I*5)18)3E.1a)9I)*Ŷ)1*8)9.X*5)9R)3E)18)9I*5)18)3E.X*a)9I)*E)18)9.*5)1R)3EŢ1)9I)*5)18)9.Xa)9R)3E)18)9I*5)18)3E.1*Ƥ)9I)3)1*8)9.X*5)9I)3EŢ1)9I*5)18)3E.1a)9I)3E)18)9.*5)18)3EŢ1*)9I)35)1*8)39.X5)9I)3EŢ18)9I*5)18)3E.15)9I)3E)18)9.X5.1I)3EŢ1)9I35)18)9.15)9I)3EŢ18)9.*5)18)3E.15)9I)35)1*8)9.X5.9I)3EŢ1)9I*5)18)E.15)9I)3)18)9.X5.18)3E.1)9I35)1*8)39.15.9I)3EŢ18)9.*5)18)E.15)9IY)3Ţ18)9.X5.18)3E.1)9I35ƈ18)E.15P9I)3EŢ18)9.X5.18)3E.15)9I35.1*8)39.X5.9I)3E.1)9.*5ƈ18)E.15)9I)3Ţ18)9.X5.18)3E.15)9I35ƈ1*)39.15P9I)3E.1)9.X*5.18)E.15)9I)3Ţ18)9.Ű5.98)3E.1)9.35.18)3E.15P9I)3E.1)9.X5.18)3E.15)9I3ś1*)9.Ű5P9I)3E.1)9.X35.18)E.15)9I)3.1)9.Ű5.9I)3E.15)9I35ś1*8)9.D5P9I)3E.1)9.X35.18)E.15)9I3.1)9.D5P9I)3E.1)9.X35.1)3E.D5)9I)3E.1)9.D5.18)3E.15)9I3ś1*)9.D5P9)3E.1)9.X35.1)E.D5)9I3E.1)9.D5P1)3E.15)9I35ś1)E.D5)9)3E.1)9.D5.1)E.15)9I3ś1n)9.D5P9)3E.1Ƨ)9.X35ś1)3E.<5)93E.1)9.D5.1)E.15)9I3ś1)9.D5P9)3E.1)9.Ű5.1)E.<5)9I3E.1ž)9.D5P1)3E.15)9.X3ś1)E.D5P93E.1ž)9.D5P1)E.<5)9.ƞ3ś1n)9.D5P1)3E.15)9.Ű35.1)E.<5)93E.1ž)9.D5P1)E.<5)9.X3ś1n)E.D5P@3E.1žk9.D5.1)3E.<5)=ƞ3E.1ūn)9.D5P1)E.15)9.Ű3ś1n)E.<5P@3E.1ž)9.D5P1)E.<5)=X3ś1ūn)9.D5P@3E.15k9.D35ś1)E.<5)@3E.15)9.D5P1E.<5k=.X3ś1ūn)E.D5P@3E.1ū5k9.D5P1)E.<5)=X3E.1n)9.D5P@E.<5k9.Ű31ūn)6.<5P@36.15k9.D5P@6.<5y=.X31n)9.D5P@36.<5k9D35P1ū6.<5)=3615k9.D5P@6.<5k=.Ű31n)6.D5P@36.15k9.D5P@6.<35)=D361n9.D5P@Ɵ6.<5k=D351ū6.<5P@36159.D5P@6.<35y=D31n)6.D5P@36.<5k=.D5P@ū6.<35y@361n9.D5P@6.<5y=D31n6.D5P@36.<5k=.D5P@ū6.<35y=D361n9.D5P@36.<5y=D3@6.<35Z@36<n=.D5P@6.<5y=D31)6.D5P@36.<5k=.D35@6.<35y=D361n9.D5P@6.<5y=D3@6.<5Z@Ƅ*36<n=.D5P@6.<35y=D361n)6.D5P@Ɨ6<nk=D3@6.<35Z@Ƅ36<n=.D5P@6.<5y=D3@6.D35Z@Ƅ36<n=.D35@6.<35y=D36<n)6.D5P@6<_y=D3@6.<35Z@Ƅ36<n=.D35P@6.<_y=D36@6.D35Z@Ɨ6<nk=.D3@ƣ6.<3_Z=r36<n=.D35P@6<_Z=ƦD3@6.D35Z@6<n=.D3@6.<_Z=Dr36@6.D35P@6<_y=D3@6.<ũ5Z@6<=.D35P@6<_Z=D3Ş@6.D35Z@6<ny=.D3@6.<Ơ_Z=Dr6<=.D3_P@6<_Z=D3@6.<ũ_Z@6<k=.D3P@6.<_Z=DŞ@6.D3_P@6<_y=D3@6.<ũ_Z=r6<=.D3_P@6<_Z=DŞ@6.D3_Z@6<y=.D3@6<_Z=řr6@6.D3_@6<_Z=D3@6.<ũ_Z=r6<k=.DP@6<_Z=řŞ@6.D3_P@6<Ťy=D3@6<ũ_Z=řr6<6.D_@6<Ť_Z=řŞ@6.<ũ_Z=6<y=.<@6<Ť_Z=řŞ@6.<3_@6<ŤZ=D@6<ũ_Z=r6@k6.<_@6<ŤZ=řŞ@6.<ũ_Z@6@Ťy=<@6<Ť_Z=řrŞ@6.<_@6tŤZ=řŞ@6.<ũ_Z=6@ŗ=.<@6<ŤZ=řŞ@6.<_@6@ŧy=<Ş@6<Ɯ_Z=řr6@k6.<_@6tŤŗ=řC@6.<ũ_P=6@ŗ=<Ş@6<ƜZ=řC@6.<_@6tŧŗ=řC@6.<Z=6@k6.<@6tŤŗ=ƖCG6.<_G6tŧŗ=<C@6tZ=ƖrC@k6.<_G6tŧŗ=řCG6.<Z`6@ŗ6<Ş@6tZ=řCG6.<G6tŧŗ=řC.G6<=6@k6.<G6tŧŗ=ƍCG6.<PG6t_ŗ=<CG6t=ƍCG6.<G6tŧŗ=vrCG6.<Z`H6šk=vƋG6t=ƍCG6.<GAQtŧŗ=vCG6t=Cšk6.vG6tŧŗ=vCG6.<PG6tk=vƋG6t=rCG6.<GAQtŧŗ=vCG6t=HCšk=vƋG6tWŗ=vCG6.<G6šŧŗ=vCG6tW=HCG6Ʃ.vGA6{ŗ=vrCG6.<W`HrCškOvCGA6{W=HCG6.<WGHQŽƊk=vCG6tW=HCšOvWGA6{=HvrCG6.mWZ`HrQšƊkOHvCG6tW=HCG6.mWGHQ{=HvCG6ŻmW=HCšOHvCGAQ{W=HrCGŷQ.mW`QŽkOHżrCG6mW=HCG6HvWGAQ{=HCGŷQmWZ`HCšƊOHvCGAQmW=HCGŷQ.mWGHQ{kOHżrCGQŻmW=HCGŷOHvCGAQ{=HCGQmWZ`HQŽOHżrCGAQmW=HCGŷOHvCGAQ{OHżrCGQmWZ`HCšOHŪCGAQ{=HrCGQŔmC`HQ{OHżrCGAQŻmW=HCGŷOHvCGAQ{OHCGQmC`HCŽOHŪCGAQmWOHCGŷOŔmC`AQ{OHrCGAQŻmWZ`HCšOHŪCGAQ{OHCGOŔmC`HQŽOHżrCGAQŻmWOHCGOHŪCGAQ{OHrCGQŔmW`AQšOHŪCGAQ{OHCGOŔmC`AQ{OHrCGAQŻmWpOHCOHŪC`AQ{OHCGOŔmW`AQŽOHCGAQmZOACOŔŪC`ApQ{OHCGQŔmWOAQOHŪC`AQţ{OHCGOŔmC`ApQOHCGAQţmWpOACOHŪC`ApQŬ{OHCGOŔmW`ApQOHC`AQţmpOACO,ŪC4`ApQŬOHCGAQţWOATOHC4`ApQŬpOHCG2ŔW`AQOHC`AQţpOAC2,W4`ApQŬ2HCG2ŔW`ATOHC`ApQţpOHC2,W4`A4QŬ2,TA2ţOAT42,W`A4QŬ2HC2ŔW`Aw2,TAp2ţpOAT2,W4`A4QŬ2HT2ţ`AT2,W`Ap2ţpjHT2ŔW4`Aw,2,TAp2ţOAT2,W`A4wŬ2HT2Ŕ4`Aw2,WAp2ţpjAT2,W`A4w,2HTAp2Ŕ`AT2,W`A4wŬp2HT2Ŕ4`Aw,2HWAp2,jAT2,WuA4w,2HTAp2Ŕ4jAw2,WƌA42,j,T2ŔuAw,2HTAp2,4j,T2,WƌA4w,p2HTAp2Ŕ4jAw,2,WA42,4j,T42,4uA4w,2H4TA42,4j,T2,WƌA4w,2,Ts42,uA4w,2,WA42,4j,4T42,uA4w,2,4Ts42,4jAT,2,WuA42,4j,Ts42,uAw,2,Ts42,4j,T2,uA4w,42,Ts42,uAw,2,Ws42,4j,T42,uA4w,2,Ts42,4jA4T,2,u;4w,42,Ts42,uAw,2,Ts42,4j,T,2,uA4w,2,Ts42,4uAT,2,Wus4w,4j,4T,s2,uAF,2,Ts42,4jA4T,2,u;4F,42,4T,s42,uAF,2,Ts42,44j,4T,2,uAF,42,4T,s42,4jA4F2,u;4ƚ,42,T,s42,4uAF,442,Ts42,4j,4F,2,u;4F,42,T,s42,u;F,42,,;4ƚ,42,T,s2,j;F,442,T,s42,4jA4F,442,u;4Ɣ,42,T,s42,j;F,442,,;42,4j,4F,c2,4,u;F,442,T,s2,jc;4F,42,4,;4Ɣ,442,F,cs2,4,j;F,442,,;2,4j,F,42,4,;F,442,T,cs2,,j;F,42,,;2,2,4F,c;2,,j;F,442,T,c;2,j;4F,42,,;F,442,4F,cs2,,j;F,442,,;2,2,F,c2,,;F,442,F,c;2,,2,F,42,,;F,2,F,c;2,,>;F,442,,c;2,,2,F,42,,;F,2,F,c;2,,2,F,42,,;2,,2,F,c2,,;F,42,,c;2,,2,4F,42,,;F,2c,F,c;2,,2c,F,2,,c;2,,>,F,42,,;F,2,F,c;2,,>,F,442,,c;2,4,2,F,c;2,,,F,2,,c;2,,>,F,442,,c;F,2c,F,c;2,,>,F,42,,c;2,,>,F,c42,,,F,2,F,c;42,,>,F,442,,c;2,,2,F,c42,,,F,>,,c;2,,>,F,442,,;F,2,F,c;42,,>,F,4>Ɔ,4,c;42,,>,F,c2,,,F,>,,;42,,>,F,42,,c;2,>,F,c2,,,4F,4>,,;2,,>,4F,42,,;4F,>,F,;2,,>,F,>,Ɲ,c;4M,,>,4F,c2,,,4F,>,,;2,,>,F,2,,c;M,>,F,2,,>,F,>,,;M,,>,F,2,,c;M,>,ƝF,;2,,>,4F,2Ɔ,,;M,>,F,2,,;M,>,,;2,,>,4F,2Ɔ,,c;M,>BF,2,,>;Ŧ,>,,;M,>,F,2,,c;M,>BF,;2,,>,F,2,,;M,>BF,2,,;M,>,,;2Ɔ,>,F,2,,;M,>BF,2,,>;Ŧ,>,,;M,>BF,-2,,;M,>,K,;2,>;F,>,,;M,>BK,2,-,;Ŧ,>,,;M,>BF,M,,;M,>BK,M,,>;K,>,,;M,>BK,-M,,;M,>,,;2,->;K,>,,;M,>BK,M,-,>;Ŧ,>,,;2,-U>BK,-M,,;M,>BK,M,->;K,>,,;M,->BK,-M,-,>;Ŧ,>B,M,->BK,M,,;M,>BK,M,->;Ŧ,MB,;M,-U>BK,-M,-,>;M,>BK,M,-U>;K,MB,;M,->BK,-M,->;Ŧ,>B,;M,-U>BK,-MB,;M,>BK,M,->;Ŧ,MB-,;M,-U>BK,-M,-,>;K,>B-K,M,-U>BK,MB,;K,>BK,-M,->;K,>B-,M,-U>BK,-MB-,>;K,>B-K,-M,-U>;Ŧ,MB-,;K,->BK,-M,-,>;K,>B-,M,-U>BK,MB-,;K,>BK,-M,-U>;Ŧ,MB-,g,->BK,-M,-U,>;K,>B-,M,-U>;K,MB-,g,->BK,-MB-U>;K,>B-,g,-UŜŜ>ŜŜŜŜŜKŜŜŜŜŜŜMB-U,>g,->B-,-M,-U>;Ŧ,MB-,g,->B-K,-MB-U,>;K,->B-,g,-U>BK,-MB-,g,->B-,-M,-U>;K,>B-,g,-JB-K,-MB-U,Jg,->B-Ŝ,-g,-UJNK,-JB-,g,-JB-,-MB-UJK,->B-,g,-UJBK,-SB-U,g,-JB-,-gB-UJ;K,-SB-,g,-JB-,-SB-UJK,-JB-,-g,-UJNK,-SB-,g,-JB-,-gB-UJK,-SB-,g,-JB-,-SB-U,g,-JB-,-g,-UJNK,-SB-,g,-JB-,-Sf-UJK,-JB-,-g,-UJN-,-Sf-,g,-JB-,-gB-UJK,-SB-,-g,-JB-,-Sf-Ug,-JB-,-g,-UJN-,-Sf-,-g,-JB-,-Sf-UJ-K,-SB-,-g,-JB-,-Sf-U,g,-JB-,-Sƙ,-UJN-K,-SB-,-g,-JB-,-Sf-U-K,-JB-,-g,-JN-,-Sf-,--g,-JB-,-Sf-UJ-K,-SB-,-g,-JB-,-Sf-U-K,-JB-,-S,-UJN-,-Sf-,--g,-JB-,-Sf-U-K,-SB-,-Sƙ,-JN-,-Sf-U--K,-J/-,-Sf-UJ-K,-S/-,--?,-JB-,-Sf-U--K,-S/-,-Sf-JN-,-Sf-U--?,-J/-,-Sf-U-K,-S/---?f-JN-,-Sf-U--K,-J/-,-Sf-UJN-K,-S/---?,-J/-,-Sf-U--K,-S/--?f-JN-,-S/-U--?,-J/--Sf-U-K,-S/---?f-JN-,-S/-U--K,-S/--?f-JN-,-S/---?,-J/--Sf-U--K,-S/---?f-J/-,-S/-U--?,-J/--?f--N-,-S/---?f-J/--S/-U--K,-S/--?f-JN-,-S/---?,-J/--?/---,-S/---?f-J/--S/---K,-J/--?f-J-N-,-?/---?/-J/--?/---,-S/--?f-JN-,-?/---ƨ,-J/--?f--N-,-?/---?f-J/--?/---K,-?/--?f-J-N-,-?/---?/-J/--?/---,-?/---?f-J/--?/---?,-J/--?/--N-,-?/---?,-J/--?/---,-?/--?/-J/-,-?/---?,-J/--?/--N-,-?/---?,-?/--?/---,-?/--?/--/-,-?/---?,-J/--?/---,-?/--Ǝ,-/--?/---,-?/--?/--N-,-?/---?,-?/--?/---,-?/--Ǝ,--/--?/---?,-?/--?/--N-,-?/--?,-/--?/---,-?/--Ǝ,--N--?/---?,-?/--?/---,-?/--?Ś-/--?/---,-?/--?/--N--?/--?,-/--?/---,-?/--?Ś-/--?/---,-?/--?/--N-,-?/--?Ś-/--?/--,-?/--?Ś--/--?/--Ś-/--?/---?/--?Ś/--?/--Ś-?/--?/-N--?/-Ś-/--?/--,-?/-?Ś/--?/-Ś-?/--?/-N--?/-Ś/--?/--,-?/-ŚN--?/-Ś/--?/---?/-Ś/-/--Ś-/-/N--?/-Ś/-/--?/-/-/-/-/-N/-/q-/-/-/N-/-/-/-N-/-/-/-/-/N/-/q-/-/-//-/-/-/N/-//-/-/-///-/-/-N/-//-/-/q-/N/-/-/N/q-////q/N/q///q///qN////qN///q///N///q///qN//q-/N-/qN//q-///q-//q-///q/Nq///q/Nq//q/Nq/Nq/q/Nq/Nq//Nq//N/N///N/N///N/N////////N/ƕN/ƕNNNNNNN/Ƣ/N/ŖŖŖŖŖŖŖŖŖŖŖŖŖŖŖŖŖŖ","cc":"RUCNUSCABRAUINARKZDZCDMXIDSASDGLIRLYMNPEMLTDAOZANECOBOETMREGTZNGVEPKNAMZTRZMCLCFMMSSAFBWKEMGUASOMAESTHFRTMYECMIQUZPGSEJPPYZWDENOCGVNITCIOMPLMYNZPHECBFGAGNUGGBLAROGHBYFIGYKGAQKHSYSNUYBDFJGRERTJTNBJNPSRHNKPMWNIBGGTLRCUGFHUKRATEHGEPTAZDKISJOPARSCZHRLKSLTGAEEEIELTLVBADONLSBSKBTCHCRDJGQGWLSMDMKALAMBEBIFKGMHTILNCRWSISVTLTWBSBZCYGSJMKWMEPRQASZTTXK","few":"AD42.5,1.6;AG17.1,-61.8;AI18.2,-63.1;AL41.1,20.2;AM40.1,45.0;AS-14.3,-170.7;AW12.5,-70.0;AX60.2,20.0;BB13.2,-59.5;BE50.5,4.4;BH26.0,50.5;BI-3.4,29.9;BL17.9,-62.8;BM32.3,-64.8;BN4.5,114.6;BQ12.2,-68.3;BS24.7,-78.1;BT27.5,90.4;BV-54.4,3.4;BZ17.2,-88.7;CC-12.5,96.8;CH46.8,8.2;CK-21.2,-159.8;CR9.6,-84.2;CV15.1,-23.6;CW12.2,-69.0;CX-10.5,105.7;CY34.9,33.2;DJ11.8,42.6;DM15.4,-61.4;FK-51.8,-58.7;FM6.9,158.2;FO62.1,-6.9;GD12.1,-61.7;GG49.5,-2.6;GI36.1,-5.3;GM13.4,-15.3;GP16.2,-61.7;GQ1.6,10.4;GS-54.4,-36.9;GU13.4,144.8;GW11.8,-15.2;HK22.4,114.1;HM-53.1,73.5;HT19.0,-73.1;IL31.5,35.1;IM54.2,-4.6;IO-7.3,72.4;JE49.2,-2.1;JM18.1,-77.3;KI1.9,-157.4;KM-11.6,43.4;KN17.3,-62.7;KW29.3,47.5;KY19.3,-81.3;LB33.9,35.8;LC13.9,-61.0;LI47.2,9.5;LS-29.6,28.2;LU49.8,6.1;MC43.8,7.4;MD47.0,28.4;ME42.7,19.4;MF18.1,-63.1;MH7.1,171.2;MK41.6,21.7;MO22.2,113.5;MP15.2,145.8;MQ14.7,-61.0;MS16.7,-62.2;MT35.9,14.5;MU-20.3,57.6;MV4.2,73.5;NC-21.3,165.5;NF-29.1,167.9;NR-0.5,166.9;NU-19.1,-169.9;PF-17.7,-149.4;PM46.9,-56.3;PN-24.4,-128.3;PR18.2,-66.4;PS31.9,35.2;PW7.5,134.6;QA25.4,51.2;RE-21.1,55.5;RW-1.9,29.9;SC-4.7,55.5;SG1.4,103.8;SH-16.0,-5.7;SI46.1,14.9;SJ78.0,20.0;SM43.9,12.5;ST0.2,6.6;SV13.8,-88.9;SX18.0,-63.1;SZ-26.5,31.4;TC21.8,-71.7;TF-49.2,69.7;TK-9.0,-172.0;TL-8.9,126.1;TO-21.2,-175.2;TT10.5,-61.4;TV-8.0,178.0;TW23.6,121.0;UM19.3,166.6;VA41.9,12.4;VC13.3,-61.2;VG18.4,-64.6;VI17.7,-64.7;VU-15.1,166.9;WF-14.3,-178.1;WS-13.6,-172.5;XK42.6,20.9;YT-12.8,45.1"};

  // Letters per script. Index = position in this list; must match DATA.s.
  var SCRIPTS = [
    "aeñøşłüãkwgé", "가나다라마여행길곳집", "あいのたびみちかゆき", "旅行城山海路家文人水",
    "абвгдежиля", "ابتجحدرسعم", "אבגדהלמש", "αβγδλπσω", "अकगतदनमयरस",
    "অকগতনমর", "අකගතනමය", "กขคนมยรส", "ກຂຄນມຍ", "កខគនមយ", "ကခဂနမယ",
    "აბგდვლმ", "ԱԲԳԴԵԼՄ", "ሀለመሰረበ", "ཀཁགངད", "ހށނރބ"
  ];

  // The route. lang is matched against the visitor's browser language.
  var STOPS = [
    { lang: "ko", code: "KR", t: "2027년 오픈 예정", at: [37.57, 126.98] },
    { lang: "en", code: "GB", t: "Launching in 2027", at: [51.51, -0.13] },
    { lang: "ja", code: "JP", t: "2027年公開予定", at: [35.68, 139.69] },
    { lang: "zh", code: "CN", t: "预计2027年上线", at: [31.23, 121.47] },
    { lang: "hi", code: "IN", t: "2027 में लॉन्च", at: [28.61, 77.21] },
    { lang: "ar", code: "EG", t: "الإطلاق في 2027", at: [30.04, 31.24], rtl: true },
    { lang: "it", code: "IT", t: "Lancio nel 2027", at: [41.9, 12.5] },
    { lang: "de", code: "DE", t: "Start im Jahr 2027", at: [52.52, 13.4] },
    { lang: "ru", code: "RU", t: "Запуск в 2027 году", at: [55.75, 37.62] },
    { lang: "fr", code: "FR", t: "Lancement en 2027", at: [48.86, 2.35] },
    { lang: "pt", code: "BR", t: "Lançamento em 2027", at: [-23.55, -46.63] },
    { lang: "es", code: "MX", t: "Lanzamiento en 2027", at: [19.43, -99.13] }
  ];

  var RAD = Math.PI / 180;
  var root = document.documentElement;
  var canvas = document.getElementById("globe");
  var say = document.getElementById("say");
  var sayText = document.getElementById("say-text");
  var launch = document.getElementById("launch");
  var copy = document.getElementById("copy");

  // The headline line speaks the visitor's language when we have it.
  var mine = (navigator.language || "en").slice(0, 2).toLowerCase();
  var home = 0;
  STOPS.forEach(function (s, i) {
    if (s.lang !== mine) return;
    home = i;
    launch.textContent = s.t;
    launch.lang = s.lang;
  });

  var gl = canvas.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: true });
  if (!gl) return;
  root.classList.add("live");

  var still = matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- country names ---------- */
  // Names come from the browser, in the language of the headline line.
  var codes = [], few = [];
  function codeAt(i) {
    var c = DATA.c.charCodeAt(i), r = c < 92 ? c - 40 : c < 256 ? c - 42 : c - 256;
    return DATA.cc.substr(r * 2, 2);
  }
  function nameLang() { return STOPS[home].lang === mine ? navigator.language : "en"; }
  function nameOf(code) {
    try {
      // The long forms of these four carry a political or older name.
      var style = /HK|MO|PS|MM/.test(code) ? "short" : "long";
      return new Intl.DisplayNames([nameLang()], { type: "region", style: style, fallback: "none" }).of(code) || "";
    } catch (e) { return ""; }
  }

  /* ---------- geometry ---------- */
  function vec(lat, lon) {
    var c = Math.cos(lat * RAD);
    return [c * Math.sin(lon * RAD), Math.sin(lat * RAD), c * Math.cos(lon * RAD)];
  }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function angle(a, b) { return Math.acos(Math.max(-1, Math.min(1, dot(a, b)))); }
  function slerp(a, b, t) {
    var w = angle(a, b), s = Math.sin(w);
    if (s < 1e-4) return a.slice();
    var x = Math.sin((1 - t) * w) / s, y = Math.sin(t * w) / s;
    return [a[0] * x + b[0] * y, a[1] * x + b[1] * y, a[2] * x + b[2] * y];
  }
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  /* ---------- letter atlas ---------- */
  var COLS = 16, ROWS = 12, CELL = 64, slots = [];
  function atlas() {
    var c = document.createElement("canvas");
    c.width = COLS * CELL; c.height = ROWS * CELL;
    var x = c.getContext("2d", { willReadFrequently: true });
    x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle";
    x.font = "600 44px RW, 'Noto Sans', 'Noto Sans CJK JP', system-ui, sans-serif";
    function ink(ch) {
      x.clearRect(0, 0, CELL, CELL);
      x.fillText(ch, CELL / 2, CELL / 2 + 2);
      var d = x.getImageData(0, 0, CELL, CELL).data, h = 0;
      for (var i = 3; i < d.length; i += 4) h = (h * 31 + d[i]) | 0;
      return h;
    }
    // A device without a font for some script draws the same box for every letter: use Latin there.
    var ok = SCRIPTS.map(function (s) { return ink(s[0]) !== ink(s[1]) && ink(s[1]) !== ink(s[2]); });
    x.clearRect(0, 0, c.width, c.height);
    var n = 0;
    SCRIPTS.forEach(function (s, k) {
      if (!ok[k]) { slots.push(slots[0]); return; }
      var from = n;
      Array.from(s).forEach(function (ch) {
        x.fillText(ch, (n % COLS + .5) * CELL, (Math.floor(n / COLS) + .5) * CELL + 2);
        n++;
      });
      slots.push([from, n - from]);
    });
    var tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  /* ---------- shaders ---------- */
  function program(vs, fs) {
    var p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(function (s) {
      var o = gl.createShader(s[0]);
      gl.shaderSource(o, "precision highp float;\n" + s[1]);
      gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o));
      gl.attachShader(p, o);
    });
    gl.linkProgram(p);
    var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (var i = 0; i < n; i++) {
      var name = gl.getActiveUniform(p, i).name.replace("[0]", "");
      u[name] = gl.getUniformLocation(p, name);
    }
    return { p: p, u: u, a: function (k) { return gl.getAttribLocation(p, k); } };
  }

  var LAND = program(
    "attribute vec3 p; attribute vec4 a;" +
    "uniform mat3 V; uniform vec2 C, S; uniform float R, D, I; uniform vec3 sun; uniform vec4 ptr; uniform vec4 rp[4];" +
    "varying vec4 col; varying float g; varying vec2 cell;" +
    "void main(){" +
    " float d=acos(clamp(dot(p,ptr.xyz),-1.,1.));" +
    " float e=ptr.w*(1.-smoothstep(.04,.30,d)); float lift=e*(.04+.10*a.x);" +
    " vec3 dir=p+(p-ptr.xyz)*e*.22;" +
    " for(int i=0;i<4;i++){ float t=rp[i].w; if(t<0.) continue;" +
    "  float r=acos(clamp(dot(p,rp[i].xyz),-1.,1.)); float f=t*.36;" +
    "  float w=exp(-pow((r-f)/.055,2.))*(1.-smoothstep(.25,1.,f));" +
    "  float k=(1.-smoothstep(f-.05,f+.01,r))*(1.-smoothstep(.13,.27,r))*(1.-smoothstep(2.6,4.2,t));" +
    "  e=max(e,max(w*.9,k)); lift+=w*.07+k*.02*a.x; dir+=(p-rp[i].xyz)*k*.22; }" +
    " float hot=smoothstep(.12,.6,e);" +
    " float pick=step(a.y,-.5)*smoothstep(.15,.55,e);" +
    " vec3 q=V*(normalize(dir)*(1.+lift));" +
    " vec2 s=C+vec2(q.x,-q.y)*R;" +
    " float t=clamp(I*1.7-a.w*.7,0.,1.); t=1.-pow(1.-t,3.);" +
    " vec2 from=S*(vec2(a.x,fract(a.w*7.31+abs(a.y)))*1.3-.15);" +
    " s=mix(from,s,t);" +
    " float day=smoothstep(-.14,.22,dot(p,sun));" +
    " vec3 c=mix(vec3(.36,.60,.74),vec3(1.,.90,.72),day);" +
    " c=mix(c,mix(vec3(1.,.52,.20),vec3(1.,.84,.30),a.x),hot);" +
    " float al=mix(.55,smoothstep(.0,.16,q.z),t)*mix(.72,1.,day);" +
    " al*=mix(1.,mix(.5,1.,step(a.y,-.5)),hot);" +
    " float dotSize=clamp(R*.0062,1.5,3.0)*(.72+.42*max(q.z,0.));" +
    " g=step(.25,pick);" +
    " float z=mix(dotSize,clamp(R*.039,13.,21.)*(.7+.3*max(q.z,0.))*pick,g);" +
    " cell=vec2(mod(a.z,16.),floor(a.z/16.));" +
    " col=vec4(c,al); gl_PointSize=z*D+(1.-g);" +
    " gl_Position=vec4(s/S*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);" +
    "}",
    "uniform sampler2D T; varying vec4 col; varying float g; varying vec2 cell;" +
    "void main(){ float m;" +
    " if(g>.5) m=texture2D(T,(cell+gl_PointCoord)/vec2(16.,12.)).a;" +
    " else m=1.-smoothstep(.34,.5,length(gl_PointCoord-.5));" +
    " float a=m*col.a; if(a<.01) discard; gl_FragColor=vec4(col.rgb*a,a); }"
  );

  // The sea: one lit disc, day and night at their real positions right now.
  var SEA = program(
    "attribute vec2 p; void main(){ gl_Position=vec4(p,0.,1.); }",
    "uniform mat3 V; uniform vec2 C, S; uniform float R, D, I; uniform vec3 sun;" +
    "void main(){ vec2 f=vec2(gl_FragCoord.x,S.y*D-gl_FragCoord.y)/D; vec2 v=(f-C)/R; v.y=-v.y;" +
    " float r=length(v); float px=1./R; vec3 sv=V*sun; float on=smoothstep(.35,1.,I);" +
    " float in_=1.-smoothstep(1.-px,1.+px,r);" +
    " vec3 n=vec3(v,sqrt(max(0.,1.-r*r))); float day=smoothstep(-.25,.45,dot(n,sv));" +
    " vec3 c=mix(vec3(.022,.115,.175),vec3(.045,.255,.345),day);" +
    " c+=vec3(.10,.26,.32)*pow(1.-n.z,3.)*(.25+.75*day);" +
    " float side=.35+.65*smoothstep(-.6,.8,dot(normalize(v+1e-4),sv.xy));" +
    " float glow=(1.-in_)*exp(-(r-1.)*9.)*.42*side;" +
    " float a=(in_+glow)*on; gl_FragColor=vec4((c*in_+vec3(.16,.46,.56)*glow)*on,a); }"
  );

  var WAY = program(
    "attribute vec4 p; uniform mat3 V; uniform vec2 C, S; uniform float R, D, H, F; varying float al; varying float hd;" +
    "void main(){ vec3 q=V*p.xyz; float back=step(q.z,0.)*step(length(q.xy),1.);" +
    " al=step(p.w,H)*(1.-back)*F; hd=smoothstep(H-.05,H,p.w)*step(H,.9999);" +
    " gl_PointSize=mix(3.4,7.,hd)*D; vec2 s=C+vec2(q.x,-q.y)*R;" +
    " gl_Position=vec4(s/S*vec2(2.,-2.)+vec2(-1.,1.),0.,1.); }",
    "varying float al; varying float hd; void main(){ float m=1.-smoothstep(.3,.5,length(gl_PointCoord-.5));" +
    " float a=m*al; if(a<.01) discard; gl_FragColor=vec4(mix(vec3(1.,.50,.16),vec3(1.,.90,.55),hd)*a,a); }"
  );

  function buffer(arr) {
    var b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
    return b;
  }

  var pts = [], landBuf, count = 0;
  function build() {
    var bits = atob(DATA.m), N = DATA.n, GA = Math.PI * (3 - Math.sqrt(5)), k = 0, out = [];
    function rnd(i, s) { var v = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return v - Math.floor(v); }
    for (var i = 0; i < N; i++) {
      if (!(bits.charCodeAt(i >> 3) >> (i & 7) & 1)) continue;
      var y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), th = i * GA;
      // Upper case marks the evenly spaced particles that may become letters.
      var code = DATA.s.charCodeAt(k++), big = code < 97, sl = slots[code - (big ? 65 : 97)];
      var x = r * Math.sin(th), z = r * Math.cos(th);
      codes.push(codeAt(pts.length));
      pts.push([x, y, z]);
      out.push(x, y, z, rnd(i, 1), big ? -1 : rnd(i, 2), sl[0] + Math.floor(rnd(i, 3) * sl[1]), rnd(i, 4));
    }
    DATA.few.split(";").forEach(function (s) {
      var ll = s.slice(2).split(",");
      few.push({ v: vec(+ll[0], +ll[1]), code: s.slice(0, 2) });
    });
    count = pts.length;
    landBuf = buffer(new Float32Array(out));
  }

  /* ---------- layout ---------- */
  var W, H, dpr, cx, cy, R, focus;
  function layout() {
    W = innerWidth; H = innerHeight; dpr = Math.min(devicePixelRatio || 1, 2);
    var box = copy.getBoundingClientRect();
    if (W >= 900 || (W > H * 1.2 && W >= 640)) {
      R = Math.min(W * .345, H * .60);
      cx = Math.max(W * .715, box.left + 40 + R); cy = H * .55; focus = 14;
      if (W - cx < R * .55) cx = W - R * .55;
    } else {
      // Phone and upright tablet: the globe rises from the bottom edge, below the text.
      var top = box.bottom + 44;
      R = Math.max(150, Math.min(W * .74, (H - top) / 1.28));
      cx = W / 2; cy = Math.max(top + R, H - R * .55); focus = 24;
    }
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  }

  /* ---------- motion ---------- */
  var cam = { lon: 0, tilt: 0 }, spin = { lon: 0, tilt: 0 };
  var here = null, trip = null, next = 0, wait = 0, idle = 0, routes = [], ripples = [], intro = 0;
  var ptr = { v: [0, 0, 1], on: 0, to: 0 };

  function aim(at) {
    return { lon: at[1], tilt: Math.max(-50, Math.min(50, at[0] - focus)) };
  }
  function ripple(v) { ripples.unshift({ v: v, t: 0 }); ripples.length = Math.min(ripples.length, 4); }
  function speak(stop) {
    // The name is in the visitor's language; at the stops of the route the line under it is in the local one.
    var name = nameOf(stop.code);
    sayText.textContent = stop.t; sayText.className = name ? "place" : "";
    if (name) {
      var b = document.createElement("b"); b.textContent = name; b.lang = nameLang();
      sayText.insertBefore(b, sayText.firstChild);
    }
    sayText.lang = stop.lang || "en";
    sayText.dir = stop.rtl ? "rtl" : "ltr";
    here = { v: vec(stop.at[0], stop.at[1]), at: stop.at, shown: true };
  }
  function travel(stop) {
    var from = here ? here.v : vec(stop.at[0], stop.at[1]), to = vec(stop.at[0], stop.at[1]);
    var w = angle(from, to), n = Math.max(8, Math.round(w * 80)), arr = [];
    for (var i = 0; i <= n; i++) {
      var t = i / n, q = slerp(from, to, t), h = 1 + Math.sin(Math.PI * t) * Math.min(.16, w * .10);
      arr.push(q[0] * h, q[1] * h, q[2] * h, t);
    }
    var a = aim(stop.at), d = ((a.lon - cam.lon) % 360 + 540) % 360 - 180;
    routes.unshift({ b: buffer(new Float32Array(arr)), n: n + 1, h: 0, f: 1 });
    routes.splice(4).forEach(function (r) { gl.deleteBuffer(r.b); });
    trip = { stop: stop, t: 0, len: still.matches ? .01 : 1.3 + w * .75, lon: cam.lon, tilt: cam.tilt, dl: d, dt: a.tilt - cam.tilt };
    spin.lon = spin.tilt = 0;
    if (here) here.shown = false;
  }
  function arrive() {
    speak(trip.stop); ripple(here.v); trip = null; wait = 3.6;
  }

  function view() {
    var l = cam.lon * RAD, t = cam.tilt * RAD, sl = Math.sin(l), cl = Math.cos(l), st = Math.sin(t), ct = Math.cos(t);
    // rows: screen x, screen y, towards the viewer. Stored column by column for WebGL.
    return [cl, st * -sl, ct * sl, 0, ct, st, -sl, st * -cl, ct * cl];
  }
  function toScreen(v, M) {
    return [M[0] * v[0] + M[3] * v[1] + M[6] * v[2], M[1] * v[0] + M[4] * v[1] + M[7] * v[2], M[2] * v[0] + M[5] * v[1] + M[8] * v[2]];
  }
  function pick(px, py) {
    var x = (px - cx) / R, y = -(py - cy) / R, r = x * x + y * y;
    if (r > 1) return null;
    var z = Math.sqrt(1 - r), M = view();
    return [M[0] * x + M[1] * y + M[2] * z, M[3] * x + M[4] * y + M[5] * z, M[6] * x + M[7] * y + M[8] * z];
  }
  function sun() {
    var d = new Date(), day = (d - Date.UTC(d.getUTCFullYear(), 0, 1)) / 864e5;
    var h = d.getUTCHours() + d.getUTCMinutes() / 60;
    return vec(-23.44 * Math.cos(2 * Math.PI * (day + 10) / 365.25), (12 - h) * 15);
  }

  /* ---------- input ---------- */
  var drag = null;
  canvas.addEventListener("pointerdown", function (e) {
    var v = pick(e.clientX, e.clientY);
    if (!v) return;
    drag = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, at: performance.now(), moved: false };
    canvas.setPointerCapture(e.pointerId);
    ptr.v = v; ptr.to = 1; spin.lon = spin.tilt = 0; idle = 5;
  });
  // One finger that lands on the globe turns it. Without this the browser takes vertical drags
  // for scrolling and pull-to-refresh. Touches outside the globe still scroll the page.
  canvas.addEventListener("touchstart", function (e) {
    var t = e.touches[0];
    if (e.touches.length === 1 && e.cancelable && pick(t.clientX, t.clientY)) e.preventDefault();
  }, { passive: false });
  canvas.addEventListener("pointermove", function (e) {
    var v = pick(e.clientX, e.clientY);
    canvas.style.cursor = drag ? "grabbing" : v ? "grab" : "";
    if (drag) {
      if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 6) {
        if (!drag.moved && trip) { trip = null; }
        drag.moved = true;
      }
      if (drag.moved) {
        var k = 1 / (R * RAD), dl = -(e.clientX - drag.x) * k, dt = (e.clientY - drag.y) * k;
        var now = performance.now(), s = Math.max(.008, (now - drag.at) / 1000);
        cam.lon += dl; cam.tilt = Math.max(-70, Math.min(70, cam.tilt + dt));
        spin.lon = spin.lon * .6 + dl / s * .4; spin.tilt = spin.tilt * .6 + dt / s * .4;
        drag.at = now; idle = 5;
      }
      drag.x = e.clientX; drag.y = e.clientY;
      v = pick(e.clientX, e.clientY);
    }
    if (v) { ptr.v = v; ptr.to = 1; } else ptr.to = 0;
  });
  function release(e) {
    if (!drag) return;
    var tap = !drag.moved && e.type === "pointerup";
    if (performance.now() - drag.at > 90 || still.matches) spin.lon = spin.tilt = 0;
    drag = null; canvas.style.cursor = "";
    if (e.pointerType !== "mouse") ptr.to = 0;
    if (!tap) return;
    var v = pick(e.clientX, e.clientY), best = -1, land = null;
    if (!v) return;
    var code = "";
    pts.forEach(function (p, i) { var d = dot(p, v); if (d > best) { best = d; land = p; code = codes[i]; } });
    // Small countries have few particles or none, so they win when the tap is about as close to them.
    // Those inside another country only win when the tap is right on them.
    var near = Math.acos(Math.min(1, best)) + .006;
    few.forEach(function (f) { var a = angle(f.v, v); if (a < (/SM|VA|MC/.test(f.code) ? Math.min(near, .006) : near)) { near = a; land = f.v; code = f.code; best = dot(land, v); } });
    if (best < Math.cos(.12)) { ripple(v); return; }
    ptr.to = 0;
    var mineStop = STOPS[home].lang === mine ? STOPS[home] : STOPS[1];
    travel({ t: mineStop.t, lang: mineStop.lang, rtl: mineStop.rtl, code: code, at: [Math.asin(land[1]) / RAD, Math.atan2(land[0], land[2]) / RAD] });
  }
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", release);
  canvas.addEventListener("pointerleave", function () { if (!drag) ptr.to = 0; });
  canvas.addEventListener("keydown", function (e) {
    var k = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, 8], ArrowDown: [0, -8] }[e.key];
    if (k) {
      trip = null; idle = 5; cam.lon += k[0]; cam.tilt = Math.max(-70, Math.min(70, cam.tilt + k[1])); e.preventDefault();
    } else if (e.key === "Enter" && !trip) { travel(STOPS[next]); next = (next + 1) % STOPS.length; }
  });

  /* ---------- frame ---------- */
  function set(P, M, s) {
    gl.useProgram(P.p);
    gl.uniformMatrix3fv(P.u.V, false, M);
    gl.uniform2f(P.u.C, cx, cy); gl.uniform2f(P.u.S, W, H);
    gl.uniform1f(P.u.R, R); gl.uniform1f(P.u.D, dpr);
    if (P.u.I) gl.uniform1f(P.u.I, intro);
    if (P.u.sun) gl.uniform3fv(P.u.sun, s);
  }
  function attr(P, name, size, stride, off) {
    var l = P.a(name);
    gl.enableVertexAttribArray(l);
    gl.vertexAttribPointer(l, size, gl.FLOAT, false, stride, off);
  }
  var quad, last = 0;
  function frame(now) {
    var dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    intro = still.matches ? 1 : Math.min(1, intro + dt / 2.2);

    if (trip) {
      trip.t = Math.min(1, trip.t + dt / trip.len);
      var k = ease(trip.t);
      cam.lon = trip.lon + trip.dl * k; cam.tilt = trip.tilt + trip.dt * k;
      routes[0].h = k;
      if (trip.t >= 1) arrive();
    } else if (!drag) {
      cam.lon += spin.lon * dt; cam.tilt = Math.max(-70, Math.min(70, cam.tilt + spin.tilt * dt));
      var f = Math.exp(-dt * 2.6); spin.lon *= f; spin.tilt *= f;
      if (idle > 0) idle -= dt;
      else if (intro >= 1 && !still.matches && (wait -= dt) <= 0) {
        travel(STOPS[next]); next = (next + 1) % STOPS.length;
      }
    }
    routes.forEach(function (r, i) {
      if (i || !trip) r.f = Math.max(0, r.f - dt * (i ? .22 : .06));
      if (i && r.h < 1) r.f = Math.max(0, r.f - dt);
    });
    ripples.forEach(function (r) { r.t += dt; });
    ptr.on += (ptr.to - ptr.on) * (1 - Math.exp(-dt * 9));

    var M = view(), s = sun();
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    set(SEA, M, s);
    gl.bindBuffer(gl.ARRAY_BUFFER, quad); attr(SEA, "p", 2, 0, 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    set(LAND, M, s);
    gl.uniform4f(LAND.u.ptr, ptr.v[0], ptr.v[1], ptr.v[2], ptr.on);
    var rp = [];
    for (var i = 0; i < 4; i++) { var r = ripples[i]; rp.push.apply(rp, r ? [r.v[0], r.v[1], r.v[2], r.t] : [0, 0, 1, -1]); }
    gl.uniform4fv(LAND.u.rp, rp);
    gl.bindBuffer(gl.ARRAY_BUFFER, landBuf);
    attr(LAND, "p", 3, 28, 0); attr(LAND, "a", 4, 28, 12);
    gl.drawArrays(gl.POINTS, 0, count);

    set(WAY, M, s);
    routes.forEach(function (r) {
      if (r.f <= 0) return;
      gl.uniform1f(WAY.u.H, r.h); gl.uniform1f(WAY.u.F, r.f);
      gl.bindBuffer(gl.ARRAY_BUFFER, r.b); attr(WAY, "p", 4, 0, 0);
      gl.drawArrays(gl.POINTS, 0, r.n);
    });

    if (here) {
      var q = toScreen(here.v, M), x = cx + q[0] * R, y = cy - q[1] * R, half = sayText.offsetWidth / 2 + 14;
      var shift = Math.max(half - x, Math.min(0, W - half - x));
      say.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
      sayText.style.transform = "translate(calc(-50% + " + shift.toFixed(1) + "px),0)";
      say.className = here.shown && q[2] > .12 && intro > .8 ? "on" : "";
    }
    requestAnimationFrame(frame);
  }

  function start() {
    try { atlas(); build(); } catch (err) { root.classList.remove("live"); return; }
    quad = buffer(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));
    layout();
    var a = aim(STOPS[home].at);
    cam.lon = a.lon; cam.tilt = a.tilt;
    speak(STOPS[home]); next = (home + 1) % STOPS.length; wait = 2.6;
    setTimeout(function () { ripple(here.v); }, still.matches ? 0 : 1700);
    addEventListener("resize", layout);
    canvas.addEventListener("webglcontextlost", function (e) { e.preventDefault(); root.classList.remove("live"); });
    canvas.addEventListener("webglcontextrestored", function () { location.reload(); });
    requestAnimationFrame(frame);
  }
  var fonts = document.fonts && document.fonts.load ? document.fonts.load("600 44px RW", "가a") : Promise.resolve();
  Promise.race([fonts, new Promise(function (r) { setTimeout(r, 1200); })]).then(start, start);
})();

/* RoamWiki launch page: a globe whose land is made of particles.
   Near a pointer or an arriving route, particles turn into letters of the script used in that country.
   Land and country outlines: Natural Earth (public domain). */
(function () {
  "use strict";
  var DATA = {"n":48000,"m":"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paTAlJSSglJSKkpKSYEpKSUFp6Tg1JSSglJSKkpKSYEpKSUFpaRQ1JSSAlNSagpKSYEpKSUFpKRU1JSSAlNTSgpKSaEpKSUFpKRU0JSSAlNSSgpISakgKSUFpqTQVJCSAkNSSgpISakgKSUFpqSUFJCaQkNCSipISaGhICUFhoSUFJCaQkFSSgpMSSmpIDUFhoSUFJCSQkFCSgpMSSmpIDWFhoSUFJiSQkFAagoMCSkpICWFgqCUFJiSUkNAagoNCSkpICWFgoCUVBkSUlJAagoNSSmpICSFgoDUVBgSUlJASgoFAampMCSkhoDUFBqSUlJASAoFAampMCSkpoCUFBoCUlNBSEoFBakpOCSkpoCQVAoCUlNASEgFASkpPASkpoCQFAoCUlNACEhNASEpNASkpoCQlAoCUlNYCEhNASEpFASkpoAQlIoCUlJICEhNASEpFASkpqAQkJoCQlJICEhNASEoFQSEpLAQkBoCQlIoCEhNQSEoBQWEpJAQkJoCQlEoCAhNYSEgJQSEppAQkJoCQlAKCAhNISEgNQSEohAQEJqCQlBKCAhFISEgNQWEohAQEJrCQkBKCAhFISEgNQWEoBQQEIpCQkBKCAhFISEgNIWFoJQQEIpCQkBqCghBISEgFIWEgJQQEIpCQkAKCghBKSAgFIWEgJQQEIpCQkAICgtBKSEgFIWEgBQUEIJCQkAICgkBKSAgFIWkgBAQEIJSQEAoCgkBKSggJIWEgBAQEgJSQEAoCgsBKaggBIWEgBAQEgJSQEEoCgkBISAgBKWAgFAUEgJSUEAICgkBISAoBKSAglAUEgJCQEEICgkBISkkBKSAgFAUEgJCQkEIaAEFISgsBKSEohAUEgpCQkEISAkFoSgkBISEghAQEgpCQFkISElFoagkBISEghCQEgpCQEkISAkFIaAkFISEolCQEgJCUFkICAkFIaAkFISAglAQkgpCQUkoCAkFoSAlFISgshCQEgpCQUkoCAEFISAkFYSAslAQEgpCQUkoCAFlISAkFYSAklAQAopCQEkoCAFloSAlFISCklAQAgpCQEgoCAEloSAkFISCklAQAopCQUoqCAEloSAEFISAklAQAspCQUooCAEloSAEFIWAklAQAkpCQQgoCAEloSAEFIWClFQQAEpCQQgoCAEloSAEFISCEFQQAEpCUQgoCAEloSAAlISCElAQAkpCUQAoCAUlqSAAlISiElAQAkpCUQAoCAUlqCAAlKSiAlAQCgpCQQAoSEUFqCAEFISCAFAQCgpQQQAoSEUFoCAEFISCAFAQigpQQQAoSEUFoCAQFICCAFQQigpAQQAoCAUBoCAQFaCCAFCQigpAQQAoAAUBoCAUFaCCAFCQCgpAQSAqAAUBoCAUFYCCAFCACgJAQSAqQAUBoCAUFYCCQFQACgJAQSgqQAUBoAAVFICCQFQACgJAQSgqAAWBqAAVBICCUFQACgJAASgoAAWBqAAVBICCUFSACgJRASooAAWBqAAVBKACVFQAigJRASoIAAWhqAAUBKICUFQACgJRASoKQAWgqAAUBaICVFAACkJRASoIRAWgoAAUBKICVBAACkBRASoIRAWgoAAUBKICVBCACkBRASgIRAWoqAAUgKICVBCICkBBASgIRAWooAAUgKICUBCIikBBASgIRQWoqBAUgIICUBCIikBRASgARQWoqBAVgIICUBCIilBRASgABQWoqBAVgaIAUACKClBBISoCBUWoIBAVgaICUACKClBBISoABUWggBAVoIJCUAAKilBBISpARUWoABQVoIJCVAAKilABISoCRUWgiBQUoYJCUACOikARISpCBcWgiBQUoQJCUAQKikARIShCBcWggBQUgQJCUACKikEBKShCBcWgABQVgQJCUISKikEBKShCBYSgABQUgQJCUIQKikEBKSgCBYSgABQUgwJSUIQKiEEBKSgCBYSgABQUgwJSUAQKCEEBKSgCBYSgABUQgwJSVAQKCEEBOCgGBeSgABQQgwJSUAQKCEEBKCgGBaSgCBUQgyJSUAwKCEEBKCAGBaSgCBUQgwJwUAwKSEEBKiAGBaSgCBUQggJQUIwKSEERKiAGBaSgCBUQggJQQAwKSEERKiAEBaCgGBWQgiJwRIwKSEERKCAEBaCAEBWQgiJQQAwKQEERKCBERaCAEBSQoiJQQIgKQEEhKCAFBaCIGBWQoiJQQIgKQAEhKCAFBaCAGBSAggJQQAoKQAEhKCAFBaCAGBSAokJQQIoKwAEhKAAFBaCAEBSAAkJQQIoKwAExKAAFBaCAFBSAAkJQAAoKQAExKAAFhaCAFBSAAkJQAAoKQAEhKAAFhOAAFBSAAkJQAAoKQAEpKAAFhKAAFBSBAkJQAAoKQQEoKAAFhKAAFBSAIkJQAAoIQQEoKAAFhKAAFBSAAlJQAAoIQQEoKAIFhKAAFBCCIlBQAAoIQQEoKABFpKAAFBCColBQBAoIQQEoKABFoKAAFBCCIlBQBIpIQQEoIABFoKAAFBCCAlBQAIpAQQEoIARFoaAIFJGCAlBQAIpCQQEoIARFoKAIFIGCAlBACIpCQREoIAQFoKAAFIGCAlBECIpCQREoIgUFoKgAFIWCAlBACApAQREoAgUFoIgAFIWCIlBECgpAUREoCgUFoIgQFIGCIlBECgpAEQEoCgUFoIgQFICCIlAUCgpAEQEoAgVFoKgUFIAiAlAUCgpAEQEoAgVFoCgUFIAiAlA06/9AUQkoAkVEoCgUFIAiAlAEiopAUSkoAkUEoCgUFIEiAlAEiohAUSgoAEUEoAgUFYGiElAEioxAUSgoAkUEoAgUEYGiEFAEighAUSgoAkUFoAgUEYGiUFAEighAESgiAkUhoAgUEYGiUFAEighAESgiAkUhoAgUEYAiUEQEigpAESgiAkWhoAgUEYAiUEQEikJAESgiAkWhiAgUEYAiUEQEikJAESgiAkWgiAgUBYAiUEQEikIRESgiAkWgiAgUhaAiUEQEikARESgqAEWgiAgchaIiUEQEikARESgKQEWgiAgUgSIiUESEikARESgKQUWgiAgUgSIiUBSAikARESgKRUSgiAgVgSIiUBSAikARETgCRUSgKAgVgSIiUBSCikARESoCRUSgKAgVgSIiUASKiEBRECoCRUSgKAAVgSIgVASKiEBRECoCRUSgKBQVgSIgVASKiEBRECoCRUCgCBQRgaIgVASKgEBRACoCRUCoCBQRgaIgVASKgEARKCICRUCoCBQBgaIgVASKgFARKCICRUGoCBQBgSJgRASKgFARKAICRUGoCBQBgSJQRASKgFARKAICRUCICBQBoSJQBASKgFARKAICReCICBQBoSJQBASKgBARKAICRaCICBQBoSJQBASKgBERKAJCRaAICBQBoSJQBASKwBERKAJCRaAICBQBISJQBISKQBEQKAJCRaAICBQBIyJQBISKQBEQKAJCRKAICBSBIiJQBISKQBEQKAJGRKAICBWBIiBQBISIQBEQKAJGRKAICBWBIiBQBISIQBEQKAJEQKAICBGBIiBQBIyIQBEQKgJFQKAICBGBIiBQBIyAQBEQKgJFQKAIGBGBIiBQBIiAQBEQIgJFQKAIGAGBIiBUBIqAQBEQIgJFQKAIEAGBIiBEBIqAQBEwAgJFQKAIEAGBIiBEBIqAQBEgAgJFQIgIFAGBImBEBIqAQBEgAgIFQIgIFAGBImAEBIqAABEgAgIFQAgIFAGBAkAEBAqAEBEoAgIFwAgIFAABIkAEBAqAEBEoAAIFgAgIFAABIlAEBAqAERAoAAIEgAgIFAAhIlAABAgAERAoAAIEgAgIFAAhIFAABAgAARAgAEJEgAAIEAAiIFAABAgAARAgAEIAoAAIAAACIEAABAAAARAgAAYAgAAIAAACIUAABAAAARAgAARAgAAIAAACIEAADIAAARAAAARAgAAIAAACIEAACAAAARAAAARCgAAIAAACIEAACIAAARAAAARAgAAQAAACIEAACIAAARAAAARAgAAQAAACIAAACIAAATAAAARAgAAQAAECIAAACIQAASAAAARAAAAQAAECQAAACIQAASAAAAQAAAAQCAACQAAACAQAACAAAAQAAAAQCAAAQAAACAAAACAQAACAAAAQAAAAQAAACAAAACAQAACAAAAQAAAAQAAAAAAAACAQAACAAAAQAAAAQAAAAAABACAAAACAAAAAAAAAQCAAAAABACAAAACAQAAAAAIAQAAAAACBAAAAAgCAAAAAAAIAAAAEAACBAAAABACAAAAAAAIBAAAEAAABAAAAAACAAAAAAAIBAAAEAAABAAAABAIAAAgAAAIAAAAAAAABAAAABAIAAAAAAAIAAAAIBAAAAAAABAAAAAAAAAIAAAAIBAAAAAAABAAAABAIAAIAAAAIAAAAABAABAAAABAIAAAAAAAIAAAAIBAAAAAAABAAAAAAIAAIAAAAIBAAAAAAABAAAABAIAAAAAAAIAAAAAAAABAAAABAIAAAAAAAIAAAAAAAABAAAABAAAAAAAAAIAAAAIAAABAAAABAAAAAAAAAIAAAAIAAAAAAAABAAAAAAAEAIAAAAIAAAAAAAABAAAAAAAEAAAAAAIAAAAAAAgBAAAAAAAEAAAAAAIAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAEAAAAEAAAAAAAAAgAAAAAAAAAAIAAEAAAAAAAAAgAAAAAAAAAAIAAEAAAAAAAAAgAAAAgAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAEAAAAAAAAAAAAQAAAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAEAAAACAAAACAAAQAAAAAQAAAAAAAACAAAACAAAAAAgAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAEAAAAAAAAAAAACAgAAAAAAAAEAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA","s":"AaAaaaaaaaaAaaaaaaeaaAaEaaaEaaaeAAaaaeaaaaaAaaaaaaAaaaaaaaaEaaaaaAaaAaaaAaaAaaaaaaaaAaaaaeaaaaaaaeAaeAaaaeaaaEAaaaaeAaeaEaAeaeEaeaaaaeaeeAeaeaAeEAaaaeaeaaeAaEaeaeaaaeaAaeeaEaaeEaaeaeaeaeaaeaeaaeaEAeAEaaEeaaeaEaeeaaeEaeaaeaeAeaeaeaeaeeaeaAaeAeeaeeaaeaEeaeeaaEeaeeEeeeeeeEeeeeeEEeeEeeeEEEeeeeEeeEeeeEeeeeeeeEeeeeeEeeEeeeeeeEeeeeeeEeeeeeEeaaeeeeaeeaAeaaeeaeeaaeaeeaaeeEAeEaeaaeeaeEEaeaeeaaEaaeaeAaEeaAeaaeeaeaeeAeaeAeaeaaeaeaeeaaeeeeaaeaaeEaeaaeaeaeaEaaeEaEeaEaaeaeaeEaEaeaeaaEeAeaaeaeaeaeeeeeeeeeeeeaEeEeeEeEaeeeEaeeEeeeEeeaeeEeeeeeeeEeaeeeeeeeaEeeEeEeEEeeeaeeeeeeAeEeeaEeeeeeEaeEeeEeeeeaeeaeeeeeeeaeeEeaeeeeEeeaeeeeeEeEeeeaeeEeeeaeeeeeeeeeaEaeeeeeeaeeeeaeeeeeeeAeeeeeeeeeaeaeeeeeeeaeeeeeeeeaeaEeeEeeeeeeEaeeeeeeaeeeeeeeeeaeAeEeeeeeeeeeaeeeeeaeaeeEeeeeEeeaeaeeeeeEEaEeEEeEEeaeaeeeeeeeaeEeeaEeeeeeaeEeeeeeeeAeaeeeeeeAeeeeeeeeeaeaeeeeeeEaEeeeaeeEEEeeaeeeeEeeeEaEaeeeeeeeaeeeeaeaEeeaaeaeaaeaeaeaeEeaeeaeaeaeaeeaaeaeeeaeeeaaeaeaaeaeeaEAEeaeaaeEaeaeeaaeaEaaeaeeaeaeaeeaaeeaeAEaeaeeeaAeeaeaeeaAeaeaAeaeEAeaeeeaaeeaeaeaeaEeaaeaeeeaEAeeaaeaeaeaeeaeaeeeaaeeaeaeEaaeaeaaEaeeaeaeeeaEeAeaeaeaAeeaeaaeeaeeeaaEeAeaeeaeaeeeaaeeaEaeeaaeeAeaeeEAeeEaeeaEaeeaeaaeeAEaaEeAeeeAaeAeaeAeeaeaeaeeaAeeaeaeaeaaeeaeAaeeaeeeaeEaeaeeaeaeEaeaaeaeeeaaeeaeaeeeaeaEeaeeaeaeaeaaeAeaeaaeeaeeeaaeeaeaeeaeaEeeaaeeaeaeeaaeaeaeaeEeaeeeaeeaeaEaeAaeaeaeaaeEaeEeaaeeaeaEeeaeeeAaEaeaeAEaaeaEaeaeeeaeeeaeeaeaeAeaaeeaeaaeaeeeaAeaeaEaeeeaeeeaeAeaeaeaaeaeaeaaeeaEeeaaeeAeaeeaeeeaaeaEeeAaeaeAeaeeeaeeeaeaeaeeaaeeeAAEeaeeeaaeaEaeAeeaeeEaeaeAeeaaeaeaeaeeeAeeeaaEaeaeaeEaeeeaaeeeeeaaeaeaeaeEaeeeaeaeaeeaAeeEaeeeeEAaeAeaeaeeaeeeaeeEeaaEaeaeaeeaeEeaAEeaEeaaEeeaaeEeeeaaeaeaeaEeAEeeaAeeaeeaaeAEaeaeeeeeaaeeeaeeaeEeaaeeeeeaaaeeaeeeeeaaeEaeeAaaeeaaeeeeeaaaeaeaeeaeeeAEeeaeeaaeeaeeeeeaeAeaeeaeeaAeeeeaaaeAEaeeeeeaaeeaeeaaaeeaeeaeeeaaaeeaeeaeeaeeeAeeaaeeaeEeeeaaeeaeeaeeAaeEeeaAAEaeaeeeeeaeaeeaeEaaeeaeeaeeEAaeaeAeEaeeaeEeaeeaaeaeaEeeeeaeaeeaeeaEeaaeAeeeaaaeeaeeaEeaaeaeeaeeAaaeeAeeaeeeaAeeaeeaeeaaeeaeeaaaeeaeeeeeAEaeEaeeaaeeaeeaeaEeaaaeEaeeaeEaAeeeaEeaaeAEaeeEeeaeaeeaEeaeeaaeeaeeaaaeeaeeeeaaeAeeAeeaAaeeaeeaeaeeaaEeaeeAeeAaeeaeeaaAEeaeEeEaeaeeaeeaeAEaEEeaeeaaeeaeeeeaaeaeeaeeaaaeeaeeaeAeeaeaeeaeeeeaaaeaeaeEaaeeAeeaeeaeaeeaeeaaaeeAeEeaeaeeaaeeaeeEeaaEaEaeaeeaaaeeaeeaEeaeaeeaeeAeeaeAeeAeeaaeeaEeaeeaeeaeeaeEaaaeeaeeAeaeeaaAeeAeeeeeaeaeaEaeeaaaeEaeeaeeAaeaEEaeeaaEeaeeeaEeaAaeeaeEeAeaaAeaeAeeaaaeeaeeaeaeeaaeaeeaeeaeeaeaeeaeeAaAeeaeeeaeeaaeaeeaeeAaaeEaeeeaeeaaaedaeeEeeaeaeAeaEeaAaEeaeeaEAeeaaeaedaeeAaeeaeaeeaeeaaaeeaeaeeaeeaAaeeaeeaaaeeaEEaeaeeaaaedaeeAaeeeaeaEaeaeEaaaeeAeeAeaeEaaEaedaEeaaaeeaeaeaeAeeaaaedaeAeEeAeaeaeaeeaaaeeaeeaeaeeaAeAedAeeaaeeaEaeEaeeaaaeeaeeeaeeaaaeeaeAEaAeeaeAeaeaeEAaaEDaeeaeeEaeaeeaeeaaaeeaeeaeaeeaaeaedaeeaaeeaeaeeaeeaaAedaEeeaeeaaaeeaeeAaaeeaeeaeaEeaaaedaeeaeaeeaeAeeaeeaaaeEaeEaeaeeaaaEdaeeaaeeaeaeAeaeeaaaedaeeaaeeaeaeeaeeaaaeeaeeaEaeeaaaedaeeaaeeAeEeaEeaaaedaeeAeaeeaAaeEAeeaAaeeaEeeaeeaaaedaeEaeAeeaeeeaeEaaaeeAeeeaeeAaedaeeaaeEaeaeEaeeaaaedaeeaaeeaeeeaeeaaaEeaeeeaeeaaedAEeAEaEeaeeeaeeaAaedaeeaeAEeaaAedaeeaaeeaeeeAeeAaAeDaeeaaeeaeeeaeeAaaedaeeeaeeaaedaeeaaeeaeaeeaeeaaaEdaEeaeaeEaeaEdaEeaaeeaeaeeaeEaaaedaeeaaeeaeeeaeeaaaedaeeaeaeeaaedaeeaaeeaeaEeaeeaaedaeeaaeeaEeDaeeaAedaeaeaeaeeaAaEdaeEaAeeaeaeeaeeaaedaedaeaeeaaedAeeAaeeaeaeAeaEeaaaedaeeaeaeeaeedaeeaaeDaeeaEaeeaaedaeeaaeeaaAeDaeeaaaedAedaAeeAaedaeeaaedAEeaeaeeAaaeDaEeaaeEaaaedAEeaAaeeaeDAeaeeaaedaeeaaeeaaedaeeaaaedaedaaeeaaedaeeaaeeaeAeaeAeEaaaedaeeaaEeAaedaeeaaaedaedaaEeaaedaeEaaeeaeeeaeeaaaedadAEaeeaaedaeeaaeeaedaeaeeaaAedaeeaaeeaaedaeEaaaedadaaeeaaedaeeaaEeadaeaeaaaedaeeaaeeaaedaeeaaaedaEdaaeeaaEdaeeaaeEaeeeaeaaaedadaaeeaaAeDaeeaEaedadaeaeaeaedaeeaaeeaaEdaeeAaaEdadaAeEaaaedAEeaaeeadEaeaaaedaeEaaaeaAedaeeaaeDaedaaeeaaedaeeAaeeaeeeAeaAAedAdaaeeAaedaeeaaedADaeeAeedaedaaadaaeeaEeaaedaedaaeeaAaedaeeaeAedadeaeaaaedaedacaaeaaedaeeaedadAaeeaeaedaedaaAdaadeaeaaaedadaaeeaaedaeeaaedadaeeaaedaedaAaEaaeeaeeaaedadaaEeaeedaedaedadeaeaaedadaCaaeaaedaeEaaEdadaAeEaeAedaEdacaadaeeEaeEaedaDaaeeaeeDaedaaadadaeaaeDadAcaaeaeeadAeeAaedadaaeeaeedapdaadadaeaeaedadcaaeaeeAdaeeaaadadaaeaAEdaDcaadaeeAaeeaedadaaeeaeEdapdaadAdaaeaedAdcaaeaEeabaPdaaadAdaaeeaaedadaadadaadAedadaAedaeedapdaadaDaaeaedadaadaeEaaedaaAedadAaadAeedadAaaDadaAdaedadaaDaeeabapdaadadaaeaaedadaadAadaaedaaaedaadaaAdaeedAPdaadadAaDaedadaadaeeaapdaaAdaadaadaeeDadaadaAdaaadaaEdaadcaadaheBapdaadadaadAadadaAdaadaAaDaaaDaadaDaHebaadaAAdaadaadaaaDaadaadAhdaaqdadaadaadaaadaaDaadadAaadaaadAadcaadahdbaaDaadaadaadaaadaadaadadaaadaadaAdaadahebaadaaadaadaaAdAAaaADAcAadadAaadadaadaAdaeAAdAadaaDaaadaaaadaadahdbaadaaDaadaadaedaadaadadaaadadAadadahEbaadaadaadaafdaeaadCaAdaDaAAdadaAdaadaeaadaaDaHdaaQdAaaaDAaadAhdbaadaadaadaadaaeaadaadadaafdAdaadaadaeaadaAdaadaAfDaaaadcaadahdBaadadaadaadaeaadaadadaafdaaadadaebaaDaadAadaafdaaeAadaadaHdaaadadaadaaDAeaadaadadaafdAaaadcaaDahebaadadaaDaadaeaadafdadAafDadaadadaeaadaadaadAafdedaAdcafdadbaadadaadAAdafaADafdAdaafdfdaadcadafaadadaadaafdAFdaadafdadbAfdadAAdCadaeaadfafDaHdaafdafDadCaFdAhfbaFdfaDaadafdafafdfaFdaDafdfdaadcafdafAfdfafdadafDafaadFAfdadbafdadadcafdafafdfAfdadafdFdaDfcafdaFbafDfAdadafdafafdfafdadafdfdadfcaFdafafdFafdadafdfAdfcafdafBafdFadadafdafAfdfafdadaFdfdadfcAfdafafdffdaDcAFdfaFdfafdafbafdfdaDfcafdafafdfafdadfafdfadfafDafbafdffdAdfCafdafafDfafDaiafdfdAHdfCafdafafdffdadFcafdfadfaFdaiaFdfdadfcafdAfafdfaFdaifcAfdfdadfafdAfafdffDadfcafdfafdfafdAIafdfDadFafdafafdffdAdfafdFDadfafdaiAfdfFdadfafdFafdfAfdaiFcafDfdadfafdafaFdFfdadfcafDfAfdfafdaiafdfdadfafDfafdffdadfcafdfdadfAfdaiafdffdadfafdfafdfafdaifafdfdadfaFdfAfDffdaDfCafdfAdaGdfafdaiafDffdadfafdfaFdffdaifcaFdFfdADfafdaffafdffdadfAFdfafdFafdaifafdffdadfAfdfafdffdadfafdffdadfafdAFFafdffDAdfafdfafDfFdaIfCAfdffdadFafdffafdffdadfafdFdafdfafdafiFaFdFfdaDfafdfafdffdAdfcafDffDadfafdaffafdfFdadFafdfafdffdafifafdffdadfafdfafdffDafdfafdffdagdfaFDfifafdffdafdfafDfafdffdafifafdffdaFdfafdffafdFfdaFdfafdffdAfdffdfifafDffdafdfafdfAfdffdafifafdFfdafDfAfdafiAfdffdafdfAfdffafdffdafifafdfFdafdfafdfFafdffdafifFdffdafdFafdfifafdffdAfdffdFfaFdFfdafIFAfdffdAfdffdfiaFdffdafIfdfFdafdffdFiffdffDafDFfdffafdffdafifafdffdadfafdfiFafdffdafifdffafDfFdafifFdffdafdfFdfiafDffdafifadffdaFdfafdafIffdFfdafiffdffafdffdAfiffdffdafdffdfiffifFdafifdffafdffDfiffdffdafiffdfiafdffdafiffdFfDafDfafdfiffiffdafifdffAfdffdfiffdfFdadffDFiffiffdafifdffafdfafdAfiffiffdaFiffdfIafdffdFiffDffAdaiffdfifFiffdAfiFDffafsFfdfiffoffDafIffdfiffiFfDafIfFdffafifaFdaFiffiffdafifdfiafSffdfiFfdffdaiffdfIffIffdaFiffdfFafsfAdafifFOffdAfiFdfifafiffdfiffdffdaiFfdfiffiFfDafifdfiaFifFdafiffoffdafifdfiFfifFdafiffdffAJfadfIffoffdafifdfifafiffdfiffdfFdaifdfiffiffdafiffdFfafjfafdfiffoffdafifDfifafiffdfiffdffaifDfiFfofFdafifdfifAfifdAFiffdffDafifdfifFiffdAfiffdffajfadfiffofdaFifdfifafifdfiffdffafifdFiffOfdafIffdfFafjFDfifFdFdAfifdfiffifdfiFfdffajfFdfiffofdafiFfdfiFaFjfdafiafDfafIFdfiffifdfiffDffajfdfiffofdafifdFIffifdfIaFdFFAFiffdfiffoFdafifFdfifaJfdfiffofafiffdfiffofDfiafdfidajffdfIffofdafiffdfifAfifdFiafdfafiffdfiffofdfiafdFifajffdfiFfoaafifFAfiffiFdAfiafdaDafifafDfiffofDfiffdfifajffdfiafoaafiffdfiffofdFiafdafajfAfdfiffOaAfiffafifafjfdfiAfdaafifFdfiffoffIAfaaiFajfaFdfiffoaafifAfafiFFofdfiafdafafIFfdFiffoaFiafafifafafdfiafOAAfiffafiffoafiafMaifaffdfiffoaafiAfaffafOfAfiafdaafffafiFFoafiafaaIfAFfdFifFoaafiffafiffoafiaafdafaffffiffoaAfiafaafaffafiafoaaFfffIffoafiaAFmAfaffDfIFfoaafIafAaiffoaafiaafmaaffffiffOafiafmafafffiffoaafiafaaiffoAafiAafmaFaffffiffoAAfiafmAfaafIaAflaafafaiffoafIafmafafdfiffOaafiaFaaifafafiaafMafaffFFiffoafiAfmaFaafiaflaAAafafaiFFoaFiaafmafaFffdfiffoaafafaafAafiaaFlaaafafaiffoafiafMafaAFifaflaaafafaifafafiaafmafafafDfIffoafafmafaafiaaflaaAfAfaifafoafiafmAfafafifaFlaaFafaaifaAAfiaaflaaafafaifafoafaflaAfaafIFaflafafaifaafiAflaFAAfafifafoAfafmafaafiaaflAFaaifAfoafaflafarafifAfLafafMAIfaafIaAfLafafaAiFafoafaFlafAafiaaflafaaaifaOaFiaflafrafifafoafafmaFaafiaaflaafaaIfafoafafLafRafifaflafamaifaafaFlaaafAfifafafaflafaAFiaaflaafaaaifoAfaflaarafIfaFoafaAmafaafaaflaaafafiffafaaflAarafiAaflafamaiaafaaflaArafiaafAfAalafafaaflAafaafiaFafaalaarafiaafLafaaMAaafaAfLaaarafiafaFaalaarafiaaflafAnaiAafAalaarafiafafaamaarafaaFlaaAfaAFiafafaanaaraFiaAfoaFanaaraFaalaarAfiafafaanaarafialafaafiaAfaanaarafIAFafaanaarafalaaaRaafiafafaanaARAfialAfanfaRafalaarafiaafAanaarIafaafaafIaafaAnaarafiaOafaFnaArafaAArafiaaFaaNAaarafialaafaAaaaafaaaraFiaaAaaAnaaraFaaraafiaafaanaarafiaoafaaAaaAfAaArafiaAaaaanaarafaaaraaaaaafaanaarafiaafaanaarafaaaArafAiaaafAnaAArafiAAAaArAaaaraAfaAaarafiaaaaaaaaaarafaaaaraaaaaafaaaaarAfiaaLaaaaaaAaaARafaaaarafiAaaAAaAaarafKaaaaRaaaaraaaaaaaaraaAiaaaaaaaaaarAFaaaarafaaAaaaaaaRaAaaalaAraAAAaraaaaaaaraaaIaaaaaaaaaaaraakaaaaraaaaarAaaaaaraaaAlaaaAaaaaraaaAaAArAAaaaraaaaaAaaraaaalaaraaaaraAaaaaAraaaaraaaaaaAAraaakaAaaraaaaaraaaaAarAaAraaRaaaaraaaaaaaRaaAAaraAaaaaaraaaKaaLaaraaaaraaAaaaraaaaraaaaAaaaraaakaaaaraaaaraaaAaaaRaaAaaAaaaaAaraaaaaaraaaaRaaaaaaaraaAkaaaaAraaaraaaaaaraaaaaaaaAaaraaaAlaaraaArAaaaaaaraaaaaaaaaaaRaaaaaaarAaaaraaaaaaraaaaaaaaaraaaraAaaAaaaraaaAaaaaaaarAaaaaaaarAaaraaaAaaAaraaaaaaaaaarAaaaaaaaAraaaaaAaaAraAaaAAaRaAaaaaaAaaaRaAAAaaaAaraaaaaaaaraaaaaaaaaaaaaaaaaaAaaaaaaaaaaraaaAaAaaAaAAAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaAAaaaaaaaaaaaaaaaaaaAAAAaAAAaaAAaaAAaaaaaaaAaaaaaaaaaAaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaAAaAaAaaAaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaaaaaaaAaaaaaAaaaAaaaaaaaAaaaaAAaaaaaaaaaaAaaaAaaaAaaaaaaaaaaaaAaaaaaaaaaaaAaaAaAaAAAAAaaAAaAaaaaaaaaaaaaaaaAAaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaAaaAaaaAaaaAaaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaAaaaaaaaaaaaAaaaAaaaaaaaAaAAaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaAaaaaaaaAaaaaaaaAaaaaaaaAaaaaAaAaAaaaAaaaaaAAAaaaAaaaaaAaaaaaaaaaaaaaaaaAaAaaaaAaaaaaaaaaaAaaaaaaaaaaaaaaAaaAAaaaaaaaaaaaaaaaaaaaaaaAaaaaaaaaAaAaaaaaaaAaaaaaaaaaaaAaaAaaaaaaaaaaaaaaaAaaaaaaaaAaaaaaAaaaaaaAaaaaaaaaaAaAAAaaAaAaaaaaaaaaaaaaaaaaaaaAaaaaaAaaaaaaaaaaaaaAAaaaaaaaaaaaaaaAaaaaaaaaaaaaaaAaaaaaaaAaaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaAaaaaaaAaaAaaaaAAAaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaaaaAaaaaaAaaaaAaaaaaaaaAaaAaAaaAaaaaAaaaaaaaaAAaaaaaaaaaaaaaaaaaaAAaaaaaaAAaaaaaaaAaaaaaaaaaaAaaaaaaaaaAaaaaAaaAaaAaaaaAaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaAaaaaaAaAaaaaaAaaaAAaaaaAaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaAaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaAAaAaAaaaaaAaAaaaaaaaaaaaaaaaaaaaaaaaaaAaaAAaaAaaaaaAaaaaaaAaaaaAaAaaaaaaaaaaaaaaaAaaaaaAaAaaaaaaaaaaaaaAaaaaaaaAaaaaaaaaaaAaaaaaaaaAaaaaaaaaaaaaAaaaAaaaaaaaaaaAaaaaaaaaAaAaaAAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaAAaAAaaaaaaaaAAAaaaAaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaAAaaaaAaaaaaaaaaaaAAaaAaaaAAaaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaAaaaaAaaaaaaaaAaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaAaaaAaaaaaaaaaAaaaaaaaAaAaaaaaaaaaaaAaAaaaaaaAaaaAaaAaAaaaaAaaaaaaaAaAaaaAaaaaaaaaaaaaaaaaaaAaaAaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaAaaaaaaaaaaAaaaaaaAaaaaaaaaaaaaaaAaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaaaAAaaaaAAaaAAaAaAaAAAaaaAaaaAaaaAaaaAaaaaaaaAaaaaaaaaaAaaaaaAaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaaaaaaAaaaaaaAAaaaAaaAAaaaAaaaaaaaaAAaaAaaaaaaaaaaaaaaAaaaaaaaaaaaaAaaaaaaaaaaaaaaAaaAaaaaaaAaaaaAaAaaAaaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaaAaaaaaaaaaaaAaAAaaaaaaaaaaaaaAaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaaaaaaAaaAaaAaaaaaaaaaaaaAaaaaaaaaaaAaaaaaaaaaaaAAaaAaaaaaaaaaaaaaaaaAaAaaAAaAAaaaAaaaAAaaAaaaaaaaaaaaaaAaaaaaaaaaaaaAaaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaAaaaaaaAAaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaaaaAAaaaAaaaaaaaaAAaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaAAAaaAaAaaaaaaAaaaaaAaaaaaAaaaaAaaaAAaaaaaaaaaAaaaaaAaaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaAaaaaaaaaAaaaAaaAaaaaaaaAaAaaAaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaAAaaAaaaaaAaaaaaaaaAaaaaaaaaaAaaAaaAaaaaaaaaaaaAaaaaaaaaaaaaaaaaaAaAaaaaAaaaaAaAaaaaaaaaaAaaaaaaaaaaaAaaaaaAaaaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaaaaAAAaaAaaaaaAaaAaaaaaaaaaaaaaaAaAaaAaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaAaaaaaaaaaaaAaaaaaaAaaaaAAaaaaaaaaaaaaaaAaaaaaaAaaaaaAaaaaaaaaaaAAaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaaAaaaaaAaaaaaAaaaaaaaAAaAaAaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaAaaAaaaaaaaAaaaaAaAaaaaAaaaaaAAaaaaaaaaAaaAaaAaaaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaAaaaaaAaaaaaaaaaAaaaaaaaaAaaaaaAaaaaaaaaaaaaaaAaaaAaaaaaaaaaaaaaAaaAAaaaaaAaaaaaaaaaaaaAaaaaaaaaaAaaAaaaAaaaaaaaaaaaaaaaAaAaaaAaaaaAaaaaaAaaaaaaaaaaaAaaaaaaaaaaaaaaaaaAaaaaaaAaAaaaaAAaaaaaaAaaaaaaaAaaaaaaaaaaaaaaaaaAaaaAaaaaaAaaaaaAaaaAaAaaaaaaaaaaaaaaAaaaaAaaaaaaaaaaaaaaaaAaaaaaaaaAaAaaAaaaaAaaaAaAaaaaaaaaAaaaaaaAaaaaAaaaAaaaaaaaaaaaaAaaaaaAaAaAaaaaaaaaaaaaaaaaaAaaaaaaaaaaaaAaaaaAaaaaaaaaAaaAaaaaaaaaaaAaaaaaAaaAAaaaaaaaaAaAaaAAaAaaAAaaAaAAaAAaa"};

  // Letters per script. Index = position in this list; must match DATA.s.
  var SCRIPTS = [
    "aeñøşłüãkwgé", "가나다라마여행길곳집", "あいのたびみちかゆき", "旅行城山海路家文人水",
    "абвгдежиля", "ابتجحدرسعم", "אבגדהלמש", "αβγδλπσω", "अकगतदनमयरस",
    "অকগতনমর", "අකගතනමය", "กขคนมยรส", "ກຂຄນມຍ", "កខគនមយ", "ကခဂနမယ",
    "აბგდვლმ", "ԱԲԳԴԵԼՄ", "ሀለመሰረበ", "ཀཁགངད", "ހށނރބ"
  ];

  // The route. lang is matched against the visitor's browser language.
  var STOPS = [
    { lang: "ko", t: "2027년 오픈 예정", at: [37.57, 126.98] },
    { lang: "en", t: "Launching in 2027", at: [51.51, -0.13] },
    { lang: "ja", t: "2027年公開予定", at: [35.68, 139.69] },
    { lang: "zh", t: "预计2027年上线", at: [31.23, 121.47] },
    { lang: "hi", t: "2027 में लॉन्च", at: [28.61, 77.21] },
    { lang: "ar", t: "الإطلاق في 2027", at: [30.04, 31.24], rtl: true },
    { lang: "it", t: "Lancio nel 2027", at: [41.9, 12.5] },
    { lang: "de", t: "Start im Jahr 2027", at: [52.52, 13.4] },
    { lang: "ru", t: "Запуск в 2027 году", at: [55.75, 37.62] },
    { lang: "fr", t: "Lancement en 2027", at: [48.86, 2.35] },
    { lang: "pt", t: "Lançamento em 2027", at: [-23.55, -46.63] },
    { lang: "es", t: "Lanzamiento en 2027", at: [19.43, -99.13] }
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
      pts.push([x, y, z]);
      out.push(x, y, z, rnd(i, 1), big ? -1 : rnd(i, 2), sl[0] + Math.floor(rnd(i, 3) * sl[1]), rnd(i, 4));
    }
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
    sayText.textContent = stop.t; sayText.lang = stop.lang || "en";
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
    pts.forEach(function (p) { var d = dot(p, v); if (d > best) { best = d; land = p; } });
    if (best < Math.cos(.12)) { ripple(v); return; }
    ptr.to = 0;
    travel({ t: "2027", at: [Math.asin(land[1]) / RAD, Math.atan2(land[0], land[2]) / RAD] });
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

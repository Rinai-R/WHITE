<script lang="ts">
import Icon from "@components/misc/Icon.svelte";
import I18nKey from "../../../../i18n/i18nKey";
import { i18n } from "../../../../i18n/translation";

interface Props {
	onclick: () => void;
	disabled?: boolean;
}

const { onclick, disabled = false }: Props = $props();
</script>

<button class="btn-plain w-9 h-9 rounded-lg" aria-label={i18n(I18nKey.musicBoxPrev)} {onclick} {disabled}>
	<Icon icon="material-symbols:skip-previous" class="text-xl" />
</button>

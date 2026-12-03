(function ($) {
    'use strict';

    function initializeAccessibleHelp() {
        $('.ichz-help').each(function () {
            var $help = $(this);
            var $tip = $help.find('.ichz-tip').first();

            if (!$tip.length) {
                return;
            }

            if (!$tip.attr('id')) {
                $tip.attr('id', 'ichz-help-' + Math.random().toString(36).slice(2, 10));
            }

            $help.attr({
                role: 'button',
                tabindex: '0',
                'aria-describedby': $tip.attr('id')
            });
        });
    }

    function initializeCheckboxActions() {
        $(document).on('click', '[data-ichz-checkbox-action]', function () {
            var action = $(this).attr('data-ichz-checkbox-action');
            var target = $(this).attr('data-ichz-checkbox-target');
            var $inputs = $(target).find('input[type="checkbox"]');

            $inputs.prop('checked', action === 'select');
        });
    }

    function initializeItemDetailProfiles() {
        $('[data-ichz-detail-profile]').each(function () {
            var $profile = $(this);
            var $customize = $profile.find('[data-ichz-customize-details]').first();
            var $options = $profile.find('[data-ichz-detail-profile-options]').first();
            var $controls = $profile.find('.ichz-checkbox-grid input, [data-ichz-checkbox-action]');

            function sync() {
                var customized = $customize.prop('checked');
                $options.prop('hidden', !customized);
                $controls.prop('disabled', !customized);
                $customize.closest('label').css('margin-bottom', customized ? '12px' : '0');
            }

            $customize.on('change', sync);
            sync();
        });
    }

    function initializeServiceLayoutProfiles() {
        $('[data-ichz-layout-profile]').each(function () {
            var $profile = $(this);
            var $customize = $profile.find('[data-ichz-customize-layout]').first();
            var $options = $profile.find('[data-ichz-layout-profile-options]').first();
            var $view = $profile.find('[data-ichz-service-room-view]').first();
            var $groupedStyle = $profile.find('[data-ichz-service-group-layout]').first();

            function sync() {
                var customized = $customize.prop('checked');
                $options.prop('hidden', !customized);
                $options.find('select').prop('disabled', !customized);
                $groupedStyle.prop('hidden', !customized || $view.val() !== 'room');
                $customize.closest('label').css('margin-bottom', customized ? '12px' : '0');
            }

            $customize.on('change', sync);
            $view.on('change', sync);
            sync();
        });
    }

    function initializeScriptToggles() {
        $('[data-ichz-script-toggle]').each(function () {
            var $toggle = $(this);
            var target = $toggle.attr('data-ichz-script-toggle');
            var $textarea = $(target);

            if (!$textarea.length) {
                return;
            }

            function sync() {
                var enabled = $toggle.prop('checked');
                $textarea.prop('readonly', !enabled).attr('aria-disabled', enabled ? 'false' : 'true');
            }

            $toggle.on('change', sync);
            sync();
        });
    }

    $(function () {
        initializeAccessibleHelp();
        initializeCheckboxActions();
        initializeItemDetailProfiles();
        initializeServiceLayoutProfiles();
        initializeScriptToggles();
    });
})(jQuery);

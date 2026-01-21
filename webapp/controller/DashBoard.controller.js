sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "superops/ThirdPartyLibs/round",
  "sap/ui/core/Fragment"
],
  function (Controller, round, Fragment) {
    "use strict";
    return Controller.extend("superops.controller.DashBoard", {
      onInit: function () {
      },

      onAfterRendering: function () {
        const board = document.querySelector('.dashboardBoard');

        if (board) {
          document.addEventListener('mousemove', (e) => {
            const { innerWidth, innerHeight } = window;
            const x = (e.clientX / innerWidth - 0.5) * 10;  // max tilt ±10°
            const y = (e.clientY / innerHeight - 0.5) * 10;

            board.style.transform = `rotateY(${x}deg) rotateX(${y * -1}deg) scale(1.02)`;
          });

          document.addEventListener('mouseleave', () => {
            board.style.transform = `rotateY(0deg) rotateX(0deg) scale(1)`;  // reset
          });
        }


        // Check if already initialized
        if ($("#roundSlider").children().length === 0) {
          $("#roundSlider").roundSlider({
            radius: 80,
            circleShape: "half-top",
            sliderType: "min-range",
            value: 25,
            min: -20,
            max: 50,
            startAngle: 315,
            editableTooltip: false,
            showTooltip: false,
            handleShape: "round",
            width: 15,
            drag: function (e) {
              // updateCenterValue(e.value);
            },
            change: function (e) {
              // updateCenterValue(e.value);
            }

          });
        }

        // Check if already initialized
        if ($("#roundSlider2").children().length === 0) {
          $("#roundSlider2").roundSlider({
            radius: 80,
            circleShape: "half-top",
            sliderType: "min-range",
            value: 25,
            min: -20,
            max: 50,
            startAngle: 315,
            editableTooltip: false,
            showTooltip: false,
            handleShape: "round",
            width: 15,
            drag: function (e) {
              // updateCenterValue(e.value);
            },
            change: function (e) {
              // updateCenterValue(e.value);
            }

          });
        }
      },

      onLogout: function () {
        this.getOwnerComponent().getRouter().navTo("RouteView1");
      },

      onFullScreenCamera: function () {
        const oView = this.getView();

        if (!this._pFullScreenCam) {
          this._pFullScreenCam = Fragment.load({
            id: oView.getId(),
            name: "superops.Fragments.fullScreenCam",
            controller: this
          }).then(function (oDialog) {
            oView.addDependent(oDialog);
            return oDialog;
          });
        }

        // Open when ready
        this._pFullScreenCam.then(function (oDialog) {
          oDialog.open();

          const onDocClick = (evt) => {
            if (evt.target && evt.target.id === "sap-ui-blocklayer-popup") {
              oDialog.close();
              document.removeEventListener("click", onDocClick, true);
            }
          };
          document.addEventListener("click", onDocClick, true);
        });
      },

      onPlayAudio: function (oEvent) {
        // Initialize audio if not already
        if (!this._oAudioElement) {
          this._oAudioElement = new Audio("Music/Lana.mp3"); // your local path
        }

        var oButton = oEvent.getSource(); // the button that triggered this

        // Toggle play/pause
        if (this._oAudioElement.paused) {
          this._oAudioElement.play().then(() => {
            // oButton.setText("Pause"); // update button text
          }).catch((error) => {
            if (error.name === "NotSupportedError") {
              console.error("Audio format is not supported by this browser.", error);
            } else {
              console.error("Error playing audio:", error);
            }
          });
        } else {
          this._oAudioElement.pause();
          // oButton.setText("Play"); // update button text
        }
      },

      onPauseAudio: function () {
        if (this._oAudioElement) {
          this._oAudioElement.pause();
        }
      },

      onStopAudio: function () {
        if (this._oAudioElement) {
          this._oAudioElement.pause();      // Pause playback
          this._oAudioElement.currentTime = 0;  // Reset to start
        }
      },

    });
  });
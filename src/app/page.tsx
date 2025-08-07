{/* Hero Section */}
      <section className="py-20 text-center">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Badge className="mb-6 bg-purple-100 text-purple-800 hover:bg-purple-200">
              <Sparkles className="h-4 w-4 mr-2" />
              Avansert AI-Stemmekloning
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 bg-clip-text text-transparent">
              Profesjonell AI-Stemmekloning for Kreative Fagfolk
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              KiStudio tilbyr avansert AI-stemmekloning basert på MiniMax Speech-02-modellene.
              Klon stemmer med bare 5-10 sekunder ren lyd og oppnå opptil 99% vokal likhet med naturtro syntetisk tale.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                <Play className="h-5 w-5 mr-2" />
                Start Stemmekloning
              </Button>
              <Button size="lg" variant="outline">
                <Volume2 className="h-5 w-5 mr-2" />
                Hør Stemmeprøver
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Audio Samples Section */}
      <section className="py-16 bg-gradient-to-r from-purple-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Hør Kvalitetsforskjellen</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Opplev den utrolige kvaliteten til KiStudio sin AI-stemmekloning. Sammenlign originale stemmer med våre klonede versjoner.
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Norwegian Sample */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-lg">NO</span>
                  </div>
                  <h3 className="text-xl font-semibold">Norsk Stemmeprøve</h3>
                  <p className="text-slate-600">Profesjonell lydbokforteller</p>
                </div>

                <div className="space-y-4">
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium text-slate-700">Original Stemme</span>
                      <Badge variant="outline">5 sek opptak</Badge>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Button size="sm" className="bg-slate-600 hover:bg-slate-700">
                        <Play className="h-4 w-4" />
                      </Button>
                      <div className="flex-1 bg-slate-200 rounded-full h-2">
                        <div className="bg-slate-600 h-2 rounded-full w-0 transition-all duration-300"></div>
                      </div>
                      <span className="text-sm text-slate-500">0:05</span>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium text-purple-700">KiStudio Klon</span>
                      <Badge className="bg-purple-100 text-purple-800">99% likhet</Badge>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                        <Play className="h-4 w-4" />
                      </Button>
                      <div className="flex-1 bg-purple-200 rounded-full h-2">
                        <div className="bg-purple-600 h-2 rounded-full w-0 transition-all duration-300"></div>
                      </div>
                      <span className="text-sm text-purple-600">0:12</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-slate-50 rounded-lg">
                  <p className="text-sm text-slate-600 italic">
                    "Velkommen til en fantastisk reise gjennom norsk litteratur. Denne historien vil ta deg med på et eventyr..."
                  </p>
                </div>
              </div>

              {/* Swedish Sample */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-lg">SV</span>
                  </div>
                  <h3 className="text-xl font-semibold">Svensk Stemmeprøve</h3>
                  <p className="text-slate-600">Podcast-vert</p>
                </div>

                <div className="space-y-4">
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium text-slate-700">Original Röst</span>
                      <Badge variant="outline">7 sek opptak</Badge>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Button size="sm" className="bg-slate-600 hover:bg-slate-700">
                        <Play className="h-4 w-4" />
                      </Button>
                      <div className="flex-1 bg-slate-200 rounded-full h-2">
                        <div className="bg-slate-600 h-2 rounded-full w-0 transition-all duration-300"></div>
                      </div>
                      <span className="text-sm text-slate-500">0:07</span>
                    </div>
                  </div>

                  <div className="bg-yellow-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium text-yellow-700">KiStudio Klon</span>
                      <Badge className="bg-yellow-100 text-yellow-800">98% likhet</Badge>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Button size="sm" className="bg-yellow-600 hover:bg-yellow-700">
                        <Play className="h-4 w-4" />
                      </Button>
                      <div className="flex-1 bg-yellow-200 rounded-full h-2">
                        <div className="bg-yellow-600 h-2 rounded-full w-0 transition-all duration-300"></div>
                      </div>
                      <span className="text-sm text-yellow-600">0:15</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-slate-50 rounded-lg">
                  <p className="text-sm text-slate-600 italic">
                    "Hej och välkommen till vår podcast! Idag ska vi prata om framtidens teknologi och hur AI förändrar vårt sätt att arbeta..."
                  </p>
                </div>
              </div>

              {/* English Sample */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-lg">EN</span>
                  </div>
                  <h3 className="text-xl font-semibold">English Voice Sample</h3>
                  <p className="text-slate-600">Professional narrator</p>
                </div>

                <div className="space-y-4">
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium text-slate-700">Original Voice</span>
                      <Badge variant="outline">6 sek recording</Badge>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Button size="sm" className="bg-slate-600 hover:bg-slate-700">
                        <Play className="h-4 w-4" />
                      </Button>
                      <div className="flex-1 bg-slate-200 rounded-full h-2">
                        <div className="bg-slate-600 h-2 rounded-full w-0 transition-all duration-300"></div>
                      </div>
                      <span className="text-sm text-slate-500">0:06</span>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium text-blue-700">KiStudio Clone</span>
                      <Badge className="bg-blue-100 text-blue-800">99% similarity</Badge>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        <Play className="h-4 w-4" />
                      </Button>
                      <div className="flex-1 bg-blue-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full w-0 transition-all duration-300"></div>
                      </div>
                      <span className="text-sm text-blue-600">0:18</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-slate-50 rounded-lg">
                  <p className="text-sm text-slate-600 italic">
                    "Welcome to this fascinating journey through the world of artificial intelligence. Today we'll explore how technology is reshaping creative industries..."
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center mt-12">
              <div className="bg-white rounded-2xl p-6 shadow-lg max-w-2xl mx-auto">
                <h3 className="text-xl font-semibold mb-4">Teknisk Informasjon</h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-600">Modell:</span>
                      <span className="font-medium">Speech-02-HD</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-600">Opptak lengde:</span>
                      <span className="font-medium">5-7 sekunder</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-slate-600">Vokal likhet:</span>
                      <span className="font-medium text-green-600">98-99%</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-600">Format:</span>
                      <span className="font-medium">WAV 48kHz</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-600">Prosessering:</span>
                      <span className="font-medium">< 30 sekunder</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-slate-600">Støy reduksjon:</span>
                      <span className="font-medium text-green-600">Automatisk</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
